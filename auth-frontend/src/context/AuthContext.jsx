// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';
import { loginRequest, logoutRequest } from '../services/authService';

const AuthContext = createContext();

const JWT_API_URL = import.meta.env.VITE_API_JWT_URL || 'http://localhost:8081';
const SESSION_API_URL = import.meta.env.VITE_API_SESSION_URL || 'http://localhost:8082/session';
const DEFAULT_MODE = import.meta.env.VITE_DEFAULT_AUTH_METHOD || 'jwt';

export const AuthProvider = ({ children }) => {
    const [authMode, setAuthMode] = useState(DEFAULT_MODE);

    const [jwtToken, setJwtToken] = useState(() => localStorage.getItem('jwt_token') || null);
    const [jwtUser, setJwtUser] = useState(() => {
        const saved = localStorage.getItem('jwt_user');
        return saved ? JSON.parse(saved) : null;
    });

    const [sessionUser, setSessionUser] = useState(null);
    const [csrfToken, setCsrfToken] = useState(null);

    useEffect(() => {
        if (jwtToken) localStorage.setItem('jwt_token', jwtToken);
        else localStorage.removeItem('jwt_token');
    }, [jwtToken]);

    useEffect(() => {
        if (jwtUser) localStorage.setItem('jwt_user', JSON.stringify(jwtUser));
        else localStorage.removeItem('jwt_user');
    }, [jwtUser]);

    const toggleAuthMode = () => {
        setAuthMode((prevMode) => (prevMode === 'jwt' ? 'session' : 'jwt'));
    };

    const activeApiUrl = authMode === 'jwt' ? JWT_API_URL : SESSION_API_URL;
    const currentUser = authMode === 'jwt' ? jwtUser : sessionUser;

    const handleLoginSuccess = async (email, password) => {
        const response = await loginRequest(email, password, authMode, activeApiUrl);

        if (authMode === 'jwt') {
            setJwtToken(response.token);
            setJwtUser(response.user);
        } else {
            setSessionUser(response.user);
            if (response.csrfToken) setCsrfToken(response.csrfToken);
        }
    };

    const logout = async () => {
        if (authMode === 'session') {
            try {
                // Reuse stored csrfToken
                await logoutRequest('session', activeApiUrl, csrfToken);
            } catch (e) {
                console.warn('Backend session logout failed, clearing local state anyway:', e.message);
            }
            setSessionUser(null);
            setCsrfToken(null);
        } else {
            setJwtToken(null);
            setJwtUser(null);
        }
    };

    const getOutgoingHeaders = () => {
        if (authMode === 'jwt') {
            return {
                'Content-Type': 'application/json',
                Authorization: jwtToken ? `Bearer ${jwtToken}` : 'None (Unauthenticated)',
            };
        } else {
            return {
                'Content-Type': 'application/json',
                'X-XSRF-TOKEN': csrfToken || '<fetched-on-demand-from-/auth/csrf>',
                'Credentials-Mode': 'include',
                Note: 'Browser automatically attaches HttpOnly Cookie (JSESSIONID=...)',
            };
        }
    };

    return (
        <AuthContext.Provider
            value={{
                authMode,
                setAuthMode,
                toggleAuthMode,
                activeApiUrl,
                jwtToken,
                jwtUser,
                sessionUser,
                csrfToken,
                currentUser,
                handleLoginSuccess,
                logout,
                getOutgoingHeaders,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) throw new Error('useAuth must be used within AuthProvider');
    return context;
};