import { useEffect } from "react";
import { useNavigate } from "react-router-dom";

import logoImg from "../assets/logo.png"; // اختياري إذا كان لديك ملف شعار
import MobileSplashScreen from "../components/MobileSplashScreen/MobileSplashScreen";

export default function SplashPage() {
  const navigate = useNavigate();

  // على شاشات الديسكتوب لا نحتاج شاشة تحميل البداية
  useEffect(() => {
    if (window.innerWidth >= 768) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  return (
    <MobileSplashScreen
      logoSrc={logoImg}
      redirectTo="/"
      duration={2200}
    />
  );
}