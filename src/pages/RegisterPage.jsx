import RegisterForm from "../components/RegisterForm/RegisterForm";

export default function RegisterPage() {
  return (
    <section
      dir="rtl"
      className="w-full min-h-[calc(100vh-80px)] bg-gradient-to-br from-[#F1F5F9] via-[#F9FAFB] to-[#E2E8F0] py-12 px-4 sm:px-6 xl:px-[120px] xl:py-[60px] flex flex-col items-center justify-center gap-[10px] font-[Cairo]"
    >
      <RegisterForm />
    </section>
  );
}