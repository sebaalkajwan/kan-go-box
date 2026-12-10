import RegisterForm from '../components/RegisterForm/RegisterForm';
import MobileBottomNav from '../components/MobileBottomNav/MobileBottomNav';

export default function RegisterPage() {
  return (
    <section
      dir="rtl"
      className="w-full min-h-[calc(100vh-80px)] bg-gradient-to-br from-surface via-white to-surface pt-6 pb-24 md:py-12 px-4 sm:px-6 xl:px-[120px] xl:py-[60px] flex flex-col items-center justify-start md:justify-center gap-[10px] font-sans overflow-x-clip"
    >
      <div className="w-full flex items-center justify-center min-w-0">
        <RegisterForm />
      </div>

      <MobileBottomNav />
    </section>
  );
}