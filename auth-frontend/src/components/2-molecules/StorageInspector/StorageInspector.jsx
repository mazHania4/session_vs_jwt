// src/components/2-molecules/StorageInspector/StorageInspector.jsx
import { useState, useEffect } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { CodeBox } from '../../1-atoms/CodeBox/CodeBox';
import './StorageInspector.css';

export const StorageInspector = () => {
    const { jwtToken, authMode } = useAuth();
    const [localState, setLocalState] = useState({});
    const [cookiesState, setCookiesState] = useState('');

    useEffect(() => {
        // Inspeccionar LocalStorage
        const items = {};
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            items[key] = localStorage.getItem(key);
        }
        setLocalState(items);

        // Inspeccionar Cookies visibles
        setCookiesState(document.cookie || 'Ninguna cookie JavaScript accesible');
    }, [jwtToken, authMode]);

    return (
        <div className="storage-inspector-card">
            <span className="inspector-subtitle">Inspector de Almacenamiento Local</span>

            <div className="storage-block">
                <label className="storage-label">LocalStorage:</label>
                <CodeBox content={Object.keys(localState).length > 0 ? localState : 'Vacio'} />
            </div>

            <div className="storage-block">
                <label className="storage-label">Cookies Visibles (document.cookie):</label>
                <CodeBox content={cookiesState} />
                <p className="storage-note">
                    <em>Nota:</em> Si el backend de Sesión usa cookies <code>HttpOnly</code>, no aparecerán aquí por seguridad (JavaScript no puede leerlas), pero el navegador las enviará automáticamente en cada petición.
                </p>
            </div>
        </div>
    );
};