// src/components/3-organisms/Sidebar/Sidebar.jsx
import { ModeSwitcher } from '../../2-molecules/ModeSwitcher/ModeSwitcher';
import { StorageInspector } from '../../2-molecules/StorageInspector/StorageInspector';
import { JwtDecoder } from '../../2-molecules/JwtDecoder/JwtDecoder';
import { HttpHeaderPreview } from '../../2-molecules/HttpHeaderPreview/HttpHeaderPreview';
import './Sidebar.css';

export const Sidebar = () => {
    return (
        <aside className="organism-sidebar">
            <div className="sidebar-header">
                <h2>Estado y Variables</h2>
                <p className="sidebar-description">Inspector en tiempo real del estado de autenticación</p>
            </div>

            <div className="sidebar-content">
                <ModeSwitcher />
                <hr className="sidebar-divider" />
                <HttpHeaderPreview />
                <hr className="sidebar-divider" />
                <JwtDecoder />
                <hr className="sidebar-divider" />
                <StorageInspector />
            </div>
        </aside>
    );
};