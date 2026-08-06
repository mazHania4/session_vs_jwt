// src/components/1-atoms/ToggleSwitch/ToggleSwitch.jsx
import './ToggleSwitch.css';

export const ToggleSwitch = ({ isToggled, onToggle, labelLeft, labelRight }) => {
    return (
        <div className="atom-toggle-container">
            {labelLeft && <span className={`toggle-label ${!isToggled ? 'active' : ''}`}>{labelLeft}</span>}

            <button
                type="button"
                className={`atom-toggle ${isToggled ? 'toggled' : ''}`}
                onClick={onToggle}
            >
                <div className="toggle-circle"></div>
            </button>

            {labelRight && <span className={`toggle-label ${isToggled ? 'active' : ''}`}>{labelRight}</span>}
        </div>
    );
};