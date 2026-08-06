// src/components/2-molecules/JwtDecoder/JwtDecoder.jsx
import { useAuth } from '../../../context/AuthContext';
import { CodeBox } from '../../1-atoms/CodeBox/CodeBox';
import './JwtDecoder.css';

// Función auxiliar para decodificar Base64URL
const decodeBase64Url = (str) => {
    try {
        const base64 = str.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(
            atob(base64)
                .split('')
                .map((c) => '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2))
                .join('')
        );
        return JSON.parse(jsonPayload);
    } catch {
        return null;
    }
};

export const JwtDecoder = () => {
    const { jwtToken } = useAuth();

    if (!jwtToken) {
        return (
            <div className="jwt-decoder-card">
                <span className="inspector-subtitle">JWT Decoder</span>
                <div className="jwt-empty-alert">No hay token JWT en memoria ni en localStorage</div>
            </div>
        );
    }

    const parts = jwtToken.split('.');
    const header = parts[0] ? decodeBase64Url(parts[0]) : null;
    const payload = parts[1] ? decodeBase64Url(parts[1]) : null;
    const signature = parts[2] || '';

    return (
        <div className="jwt-decoder-card">
            <span className="inspector-subtitle">JWT Inspector (Decodificado)</span>

            <div className="jwt-section">
                <label className="jwt-label jwt-header">Header (Algoritmo y Tipo):</label>
                <CodeBox content={header} />
            </div>

            <div className="jwt-section">
                <label className="jwt-label jwt-payload">Payload (Claims / Datos del Usuario):</label>
                <CodeBox content={payload} />
            </div>

            <div className="jwt-section">
                <label className="jwt-label jwt-signature">Signature (Firma de Verificación):</label>
                <CodeBox content={signature || 'Sin firma'} />
            </div>
        </div>
    );
};