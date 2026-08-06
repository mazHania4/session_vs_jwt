// src/components/1-atoms/Input/Input.jsx
import './Input.css';

export const Input = ({ type = 'text', value, onChange, placeholder, name, required = false, disabled = false }) => {
    return (
        <input
            type={type}
            name={name}
            className="atom-input"
            value={value}
            onChange={onChange}
            placeholder={placeholder}
            required={required}
            disabled={disabled}
        />
    );
};