// src/components/1-atoms/Button/Button.jsx
import './Button.css';

export const Button = ({
   children,
   onClick,
   variant = 'primary',
   type = 'button',
   disabled = false
}) => {
    return (
        <button
            type={type}
            className={`atom-button ${variant}`}
            onClick={onClick}
            disabled={disabled}
        >
            {children}
        </button>
    );
};