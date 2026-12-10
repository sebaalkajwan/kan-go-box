import LoginForm from '../components/LoginForm/LoginForm';
import MobileBottomNav from '../components/MobileBottomNav/MobileBottomNav';

export default function LoginPage() {
  return (
    <section
      dir="rtl"
      className="w-full min-h-[calc(100vh-80px)] bg-gradient-to-br from-surface via-white to-surface pt-6 pb-24 md:py-12 px-4 sm:px-6 xl:px-[120px] xl:py-[60px] flex items-start md:items-center justify-center font-sans overflow-x-clip"
    >
      <div className="w-full max-w-[1180px] mx-auto xl:px-[24px] xl:py-[40px] flex items-center justify-center min-w-0">
        <LoginForm />
      </div>

      <MobileBottomNav />
    </section>
  );
}