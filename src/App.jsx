import { Routes, Route } from 'react-router-dom';
import AppProviders from './app/providers/AppProviders';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ServicesPage from './pages/ServicesPage';
import ServiceDetailsPage from './pages/ServiceDetailsPage';

export default function App() {
  return (
    <AppProviders>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/services" element={<ServicesPage/>} />
          <Route path="/ServiceDetailsPage" element={<ServiceDetailsPage/>} />
        </Route>
      </Routes>
    </AppProviders>
  );
}