// src/services/authService.js

export const getCsrfToken = async (sessionApiUrl) => {
    try {
        const response = await fetch(`${sessionApiUrl}/auth/csrf`, {
            method: 'GET',
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error(`Failed to fetch CSRF token (${response.status})`);
        }

        return await response.json(); // { token, parameterName, headerName }
    } catch (error) {
        if (error.name === 'TypeError') {
            throw new Error(`Unable to connect to Session backend at ${sessionApiUrl}`);
        }
        throw error;
    }
};

export const loginRequest = async (email, password, authMode, apiUrl) => {
    if (authMode === 'jwt') {
        const response = await fetch(`${apiUrl}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json().catch(() => ({}));

        if (!response.ok) {
            throw new Error(data.message || `JWT Login failed (${response.status})`);
        }

        return data;
    } else {
        // 1. Fetch CSRF token
        const csrfData = await getCsrfToken(apiUrl);

        // 2. Perform Login with the fetched CSRF header
        const response = await fetch(`${apiUrl}/auth/login`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                [csrfData.headerName || 'X-XSRF-TOKEN']: csrfData.token,
            },
            credentials: 'include',
            body: JSON.stringify({ email, password }),
        });

        if (!response.ok) {
            const errorText = await response.text().catch(() => '');
            throw new Error(errorText || `Session Login failed (${response.status})`);
        }

        return {
            user: { email, role: 'USER' },
            csrfToken: csrfData.token,
        };
    }
};

/**
 * Reuses active CSRF token if available; otherwise fetches a new one on demand.
 */
export const logoutRequest = async (authMode, apiUrl, existingCsrfToken = null) => {
    if (authMode === 'session') {
        let tokenToUse = existingCsrfToken;

        // Fallback: fetch a fresh CSRF token if we don't have one stored
        if (!tokenToUse) {
            const csrfData = await getCsrfToken(apiUrl);
            tokenToUse = csrfData.token;
        }

        const response = await fetch(`${apiUrl}/auth/logout`, {
            method: 'POST',
            headers: {
                'X-XSRF-TOKEN': tokenToUse,
            },
            credentials: 'include',
        });

        if (!response.ok) {
            throw new Error(`Session Logout failed (${response.status})`);
        }
    }
};