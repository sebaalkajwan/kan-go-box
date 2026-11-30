import LoginForm from '../components/LoginForm/LoginForm';

export default function LoginPage() {
  return (
    <section
      dir="rtl"
      className="w-full min-h-[calc(100vh-80px)] bg-gradient-to-br from-surface via-white to-surface py-12 px-4 sm:px-6 xl:px-[120px] xl:py-[60px] flex items-center justify-center font-sans"
    >
      <div className="w-full max-w-[1180px] mx-auto xl:px-[24px] xl:py-[40px] flex items-center justify-center">
        <LoginForm />
      </div>
    </section>
  );
}