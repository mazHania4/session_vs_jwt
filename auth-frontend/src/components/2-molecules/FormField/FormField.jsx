// src/components/2-molecules/FormField/FormField.jsx
import { Input } from '../../1-atoms/Input/Input';
import './FormField.css';

export const FormField = ({ label, type, value, onChange, placeholder, name, required, error }) => {
    return (
        <div className="molecule-form-field">
            {label && <label className="form-field-label">{label}</label>}
            <Input
                type={type}
                name={name}
                value={value}
                onChange={onChange}
                placeholder={placeholder}
                required={required}
            />
            {error && <span className="form-field-error">{error}</span>}
        </div>
    );
};