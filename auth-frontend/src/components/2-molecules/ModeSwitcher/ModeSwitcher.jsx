// src/components/2-molecules/ModeSwitcher/ModeSwitcher.jsx
import { useAuth } from '../../../context/AuthContext';
import { ToggleSwitch } from '../../1-atoms/ToggleSwitch/ToggleSwitch';
import './ModeSwitcher.css';

export const ModeSwitcher = () => {
    const { authMode, toggleAuthMode, activeApiUrl } = useAuth();

    return (
        <div className="mode-switcher-card">
            <div className="mode-switcher-header">
                <span className="mode-switcher-title">Modo de Autenticación</span>
            </div>

            <ToggleSwitch
                isToggled={authMode === 'session'}
                onToggle={toggleAuthMode}
                labelLeft="JWT Mode"
                labelRight="Session Mode"
            />

            <div className="mode-switcher-url">
                <strong>API Activa:</strong> <code>{activeApiUrl}</code>
            </div>
        </div>
    );
};