// src/components/3-organisms/Navbar/Navbar.jsx
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../../context/AuthContext';
import { Button } from '../../1-atoms/Button/Button';
import './Navbar.css';

export const Navbar = () => {
    const { currentUser, logout, authMode } = useAuth();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="organism-navbar">
            <div className="navbar-brand">
                <Link to="/" className="navbar-logo">
                    Auth Lab
                </Link>
            </div>

            <div className="navbar-links">
                <Link to="/" className="nav-link">
                    Home
                </Link>

                {currentUser ? (
                    <div className="navbar-user-info">
            <span className="user-badge">
              {currentUser.name || currentUser.email} ({authMode.toUpperCase()})
            </span>
                        <Button variant="outline" onClick={handleLogout}>
                            Logout
                        </Button>
                    </div>
                ) : (
                    <Button variant="primary" onClick={() => navigate('/login')}>
                        Login
                    </Button>
                )}
            </div>
        </nav>
    );
};