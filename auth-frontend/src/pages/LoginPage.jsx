// src/pages/LoginPage.jsx
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LoginForm } from '../components/3-organisms/LoginForm/LoginForm';
import { Button } from '../components/1-atoms/Button/Button';
import './LoginPage.css';

export const LoginPage = () => {
    const { currentUser, logout, authMode } = useAuth();
    const navigate = useNavigate();

    return (
        <div className="login-page-container">
            {!currentUser ? (
                <LoginForm />
            ) : (
                <div className="logged-in-card">
                    <h2>Already Authenticated</h2>
                    <p>
                        You are currently logged in using <strong>{authMode.toUpperCase()}</strong> mode as:
                    </p>
                    <div className="user-details-box">
                        <code>{JSON.stringify(currentUser, null, 2)}</code>
                    </div>
                    <div className="logged-in-actions">
                        <Button variant="primary" onClick={() => navigate('/')}>
                            Return to Home
                        </Button>
                        <Button variant="outline" onClick={logout}>
                            Log Out
                        </Button>
                    </div>
                </div>
            )}
        </div>
    );
};