// src/components/3-organisms/LoginForm/LoginForm.jsx
import { useState, useEffect } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { useNotification } from '../../../context/NotificationContext';
import { FormField } from '../../2-molecules/FormField/FormField';
import { Button } from '../../1-atoms/Button/Button';
import './LoginForm.css';

export const LoginForm = () => {
    const { authMode, activeApiUrl, handleLoginSuccess } = useAuth();
    const { showToast } = useNotification();

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [isLoading, setIsLoading] = useState(false);

    // Set default form values according to the mode active
    useEffect(() => {
            setEmail('user1@mail.com');
            setPassword('password123');
    }, [authMode]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            await handleLoginSuccess(email, password);
            showToast(`Logged in successfully using ${authMode.toUpperCase()}!`, 'success');
        } catch (error) {
            showToast(error.message, 'error');
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <form className="organism-login-form" onSubmit={handleSubmit}>
            <div className="login-form-header">
                <h2>Sign In</h2>
                <span className={`mode-badge ${authMode}`}>{authMode.toUpperCase()} Mode</span>
            </div>

            <FormField
                label='Email Address'
                type='email'
                name="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={authMode === 'jwt' ? 'user@example.com' : 'alice'}
                required
            />

            <FormField
                label="Password"
                type="password"
                name="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                required
            />

            <div className="login-form-actions">
                <Button type="submit" variant="primary" disabled={isLoading}>
                    {isLoading ? 'Authenticating...' : `Login via ${authMode.toUpperCase()}`}
                </Button>
            </div>

            <div className="login-form-footer">
                <div class="mode-switcher-url">Target: <code>{activeApiUrl}/auth/login</code></div>
            </div>
        </form>
    );
};