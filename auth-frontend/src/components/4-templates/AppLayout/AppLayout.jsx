// src/components/4-templates/AppLayout/AppLayout.jsx
import { Navbar } from '../../3-organisms/Navbar/Navbar';
import { Sidebar } from '../../3-organisms/Sidebar/Sidebar';
import './AppLayout.css';

export const AppLayout = ({ children }) => {
    return (
        <div className="app-layout-container">
            <main className="app-layout-main">
                <Navbar />
                {children}
            </main>
            <Sidebar />
        </div>
    );
};