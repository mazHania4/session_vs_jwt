// src/components/3-organisms/LoginForm/LoginForm.jsx
import { useState } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useNotification } from '../../../context/NotificationContext';
import { FormField } from '../../2-molecules/FormField/FormField';
import { Button } from '../../1-atoms/Button/Button';
import './LoginForm.css';

export const LoginForm = () => {
    const [formData, setFormData] = useState({ email: 'user@example.com', password: 'password123' });
    const [isLoading, setIsLoading] = useState(false);

    const { authMode, activeApiUrl, handleLoginSuccess } = useAuth();
    const { showToast } = useNotification();

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // Intentamos iniciar sesión pasándole las credenciales y la configuración del modo activo
            await handleLoginSuccess(formData.email, formData.password);
            showToast(`¡Inicio de sesión exitoso en modo ${authMode.toUpperCase()}!`, 'success');
        } catch (error) {
            showToast(error.message, 'error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form className="organism-login-form" onSubmit={handleSubmit}>
            <div className="login-form-header">
                <h2>Iniciar Sesión</h2>
                <span className={`mode-badge ${authMode}`}>
          Conectando a {authMode.toUpperCase()} API
        </span>
            </div>

            <FormField
                label="Correo Electrónico"
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="tu@email.com"
                required
            />

            <FormField
                label="Contraseña"
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="••••••••"
                required
            />

            <div className="login-form-actions">
                <Button type="submit" variant="primary" disabled={isLoading}>
                    {isLoading ? 'Autenticando...' : `Ingresar con ${authMode.toUpperCase()}`}
                </Button>
            </div>

            <div className="login-form-footer">
                <div class="mode-switcher-url">Target URL: <code>{activeApiUrl}/login</code></div>
            </div>
        </form>
    );
};