// src/context/AuthContext.jsx
import { createContext, useContext, useState, useEffect } from 'react';
import { loginRequest } from '../services/authService';

const AuthContext = createContext();

const JWT_API_URL = import.meta.env.VITE_API_JWT_URL || 'http://localhost:5000/api/jwt';
const SESSION_API_URL = import.meta.env.VITE_API_SESSION_URL || 'http://localhost:4000/api/session';
const DEFAULT_MODE = import.meta.env.VITE_DEFAULT_AUTH_METHOD || 'jwt';

export const AuthProvider = ({ children }) => {
    const [authMode, setAuthMode] = useState(DEFAULT_MODE);

    // Estados independientes para JWT y Session
    const [jwtToken, setJwtToken] = useState(() => localStorage.getItem('jwt_token') || null);
    const [jwtUser, setJwtUser] = useState(() => {
        const saved = localStorage.getItem('jwt_user');
        return saved ? JSON.parse(saved) : null;
    });

    const [sessionUser, setSessionUser] = useState(null);

    // Sincronizar JWT en localStorage
    useEffect(() => {
        if (jwtToken) {
            localStorage.setItem('jwt_token', jwtToken);
        } else {
            localStorage.removeItem('jwt_token');
        }
    }, [jwtToken]);

    useEffect(() => {
        if (jwtUser) {
            localStorage.setItem('jwt_user', JSON.stringify(jwtUser));
        } else {
            localStorage.removeItem('jwt_user');
        }
    }, [jwtUser]);

    const toggleAuthMode = () => {
        setAuthMode((prevMode) => (prevMode === 'jwt' ? 'session' : 'jwt'));
    };

    const activeApiUrl = authMode === 'jwt' ? JWT_API_URL : SESSION_API_URL;
    const currentUser = authMode === 'jwt' ? jwtUser : sessionUser;

    // Método principal ejecutado por el LoginForm
    const handleLoginSuccess = async (email, password) => {
        // 1. Ejecutar la llamada HTTP según el backend activo
        const response = await loginRequest(email, password, authMode, activeApiUrl);

        // 2. Guardar variables según la estrategia
        if (authMode === 'jwt') {
            // En JWT recibimos explícitamente el token en la respuesta
            if (!response.token) {
                throw new Error('La respuesta JWT no incluyó el token esperado');
            }
            setJwtToken(response.token);
            setJwtUser(response.user || { email });
        } else {
            // En Session la cookie la maneja el navegador.
            // Guardamos únicamente los datos del perfil retornado
            setSessionUser(response.user || { email });
        }
    };

    const logout = () => {
        if (authMode === 'jwt') {
            setJwtToken(null);
            setJwtUser(null);
        } else {
            setSessionUser(null);
            // Para cerrar sesión real en modo Session deberíamos consumir /logout del backend con credentials: 'include'
        }
    };

    const getOutgoingHeaders = () => {
        if (authMode === 'jwt') {
            return {
                'Content-Type': 'application/json',
                Authorization: jwtToken ? `Bearer ${jwtToken}` : 'Ninguno (no autenticado)'
            };
        } else {
            return {
                'Content-Type': 'application/json',
                'Credentials-Mode': 'include',
                Note: 'El navegador adjuntará automáticamente la cookie "sid=..." en las peticiones'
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
                currentUser,
                handleLoginSuccess,
                logout,
                getOutgoingHeaders
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth debe ser usado dentro de un AuthProvider');
    }
    return context;
};