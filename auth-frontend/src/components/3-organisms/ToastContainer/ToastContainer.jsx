// src/components/3-organisms/ToastContainer/ToastContainer.jsx
import { useNotification } from '../../../context/NotificationContext';
import { ToastItem } from '../../2-molecules/ToastItem/ToastItem';
import './ToastContainer.css';

export const ToastContainer = () => {
    const { toasts, removeToast } = useNotification();

    if (toasts.length === 0) return null;

    return (
        <div className="toast-container">
            {toasts.map((toast) => (
                <ToastItem key={toast.id} toast={toast} onClose={removeToast} />
            ))}
        </div>
    );
};