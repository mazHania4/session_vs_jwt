// src/components/1-atoms/CodeBox/CodeBox.jsx
import './CodeBox.css';

export const CodeBox = ({ content, language = 'json', emptyMessage = 'Sin datos' }) => {
    let formattedContent = content;

    if (content && typeof content === 'object') {
        formattedContent = JSON.stringify(content, null, 2);
    }

    return (
        <pre className={`atom-code-box ${!formattedContent ? 'empty' : ''}`}>
      <code>{formattedContent || emptyMessage}</code>
    </pre>
    );
};