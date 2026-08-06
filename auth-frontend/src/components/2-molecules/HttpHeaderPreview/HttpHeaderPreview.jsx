// src/components/2-molecules/HttpHeaderPreview/HttpHeaderPreview.jsx
import { useAuth } from '../../../context/AuthContext';
import { CodeBox } from '../../1-atoms/CodeBox/CodeBox';

export const HttpHeaderPreview = () => {
    const { getOutgoingHeaders, authMode } = useAuth();

    return (
        <div className="http-header-preview">
            <span className="inspector-subtitle">Cabeceras de Petición HTTP ({authMode.toUpperCase()})</span>
            <CodeBox content={getOutgoingHeaders()} />
        </div>
    );
};