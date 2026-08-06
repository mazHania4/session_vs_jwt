// src/pages/LandingPage.jsx
import { useNavigate } from 'react-router-dom';
import { Button } from '../components/1-atoms/Button/Button';
import './LandingPage.css';

export const LandingPage = () => {
    const navigate = useNavigate();

    return (
        <div className="landing-page">
            {/* Hero Section */}
            <section className="hero-section">
                <h1>JWT vs. Session-Based Authentication</h1>
                <p className="hero-subtitle">
                    An interactive laboratory to compare stateless token authentication with server-side session management in real-time.
                </p>
                <div className="hero-actions">
                    <Button variant="primary" onClick={() => navigate('/login')}>
                        Go to Login Page →
                    </Button>
                </div>
            </section>

            {/* Placeholders for upcoming content */}
            <section className="comparison-grid">
                <div className="comparison-card">
                    <div className="card-badge jwt">Stateless</div>
                    <h2>JSON Web Tokens (JWT)</h2>
                    <p className="placeholder-text">
                        [ Content Placeholder: Explain how JWTs store encoded claims in the client (localStorage/cookies), how cryptographic signatures verify validity, and why they scale well for microservices without a shared session store. ]
                    </p>
                </div>

                <div className="comparison-card">
                    <div className="card-badge session">Stateful</div>
                    <h2>Session-Based Auth</h2>
                    <p className="placeholder-text">
                        [ Content Placeholder: Explain how server-side sessions store user data in RAM/Redis/Database, how the server issues an HTTP-Only session cookie (`sid`), and how instant revocation works. ]
                    </p>
                </div>
            </section>
        </div>
    );
};