// src/App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { NotificationProvider } from './context/NotificationContext';
import { AuthProvider } from './context/AuthContext';
import { ToastContainer } from './components/3-organisms/ToastContainer/ToastContainer';
import { AppLayout } from './components/4-templates/AppLayout/AppLayout';

import { LandingPage } from './pages/LandingPage';
import { LoginPage } from './pages/LoginPage';

export default function App() {
    return (
        <BrowserRouter>
            <NotificationProvider>
                <AuthProvider>
                    <AppLayout>
                        <Routes>
                            <Route path="/" element={<LandingPage />} />
                            <Route path="/login" element={<LoginPage />} />
                        </Routes>
                    </AppLayout>
                    <ToastContainer />
                </AuthProvider>
            </NotificationProvider>
        </BrowserRouter>
    );
}