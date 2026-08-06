// src/components/2-molecules/ToastItem/ToastItem.jsx
import './ToastItem.css';

const ICONS = {
    error: ':(',
    success: ':)',
    warning: '-_-',
    info: ':0'
};

export const ToastItem = ({ toast, onClose }) => {
    return (
        <div className={`toast-item ${toast.type}`}>
            <span className="toast-icon">{ICONS[toast.type] || 'ℹ️'}</span>
            <p className="toast-message">{toast.message}</p>
            <button type="button" className="toast-close-btn" onClick={() => onClose(toast.id)}>
                ✕
            </button>
        </div>
    );
};