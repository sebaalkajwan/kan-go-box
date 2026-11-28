import { Routes, Route } from 'react-router-dom';
import AppProviders from './app/providers/AppProviders';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';

export default function App() {
  return (
    <AppProviders>
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
        </Route>
      </Routes>
    </AppProviders>
  );
}