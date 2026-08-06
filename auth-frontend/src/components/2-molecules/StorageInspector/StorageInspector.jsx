// src/components/2-molecules/StorageInspector/StorageInspector.jsx
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from '../../../context/AuthContext';
import { CodeBox } from '../../1-atoms/CodeBox/CodeBox';
import { Button } from '../../1-atoms/Button/Button';
import './StorageInspector.css';

export const StorageInspector = () => {
    const { jwtToken, authMode, sessionUser } = useAuth();
    const [localState, setLocalState] = useState({});
    const [visibleCookies, setVisibleCookies] = useState('');

    const refreshStorage = useCallback(() => {
        const items = {};
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            items[key] = localStorage.getItem(key);
        }
        setLocalState(items);
        setVisibleCookies(document.cookie || 'None');
    }, []);

    useEffect(() => {
        refreshStorage();
    }, [jwtToken, authMode, sessionUser, refreshStorage]);

    return (
        <div className="storage-inspector-card">
            <div className="inspector-title-row">
                <span className="inspector-subtitle">Client Storage & Security Status</span>
                <Button variant="outline" onClick={refreshStorage}>
                    Refresh
                </Button>
            </div>

            {/* LocalStorage Section */}
            <div className="storage-block">
                <div className="storage-label-row">
                    <label className="storage-label">LocalStorage (JWT Mode)</label>
                </div>
                <CodeBox content={Object.keys(localState).length > 0 ? localState : 'Empty'} />
            </div>

            {/* Cookie Section */}
            <div className="storage-block">
                <div className="storage-label-row">
                    <label className="storage-label">Cookie Jar</label>
                </div>

                <div className="cookie-status-box">
                    <div className="status-item">
                        <strong>JS Accessible Cookies:</strong>
                        <code>{visibleCookies}</code>
                    </div>
                    <div className="status-item">
                        <strong>Browser Cookie Jar:</strong>
                        <span className="status-text">
              {sessionUser
                  ? 'JSESSIONID Stored securely in Browser memory'
                  : 'No active session cookie'}
            </span>
                    </div>
                </div>

                <p className="storage-note">
                    <strong>Why is JSESSIONID missing from document.cookie?</strong><br />
                    Because the backend sets the <code>HttpOnly</code> flag. This blocks JavaScript from reading the cookie, protecting the session against XSS credential theft. To verify the raw cookie: <strong>DevTools - Application - Cookies</strong>.
                </p>
            </div>
        </div>
    );
};