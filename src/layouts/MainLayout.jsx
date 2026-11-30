import { Outlet } from 'react-router-dom';
import Header from '../components/Header/Header';
import Footer from '../components/Footer/Footer';

export default function MainLayout() {
  return (
    <div
      dir="rtl"
      className="min-h-screen w-full overflow-x-hidden flex flex-col bg-white text-text-primary font-sans"
    >
      <Header />
      <main className="flex-1 w-full min-w-0">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}