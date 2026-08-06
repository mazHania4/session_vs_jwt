// src/services/authService.js

/**
 * Realiza el inicio de sesión contra el backend activo
 * @param {string} email
 * @param {string} password
 * @param {string} authMode - 'jwt' | 'session'
 * @param {string} apiUrl - URL base del backend activo
 */
export const loginRequest = async (email, password, authMode, apiUrl) => {
    const endpoint = `${apiUrl}/login`;

    // Configuración base de la petición
    const options = {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
    };

    // REGLA CLAVE PARA SESIONES:
    // Si estamos en modo sesión, debemos incluir credentials: 'include'
    // para permitir que el navegador reciba e incluya cookies de/para otros dominios/puertos.
    if (authMode === 'session') {
        options.credentials = 'include';
    }

    try {
        const response = await fetch(endpoint, options);
        const data = await response.json();

        if (!response.ok) {
            throw new Error(data.message || `Error ${response.status}: No se pudo iniciar sesión`);
        }

        return data; // Devuelve { token, user } en JWT o { user } en Session
    } catch (error) {
        // Si la API backend no está levantada aún, capturamos el fallo de red
        if (error.name === 'TypeError' && error.message === 'Failed to fetch') {
            throw new Error(`No se pudo conectar al servidor backend (${authMode.toUpperCase()}) en ${apiUrl}`);
        }
        throw error;
    }
};