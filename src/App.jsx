import { useEffect, useState } from "react";
import { Routes, Route, useLocation } from "react-router-dom";

import AppProviders from "./app/providers/AppProviders";
import MainLayout from "./layouts/MainLayout";
import MobileSplashScreen from "./components/MobileSplashScreen/MobileSplashScreen";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import BookingPage from "./pages/BookingPage";
import ServicesPage from "./pages/ServicesPage";
import BookingDetailsPage from "./pages/BookingDetailsPage";
import BookingSuccessPage from "./pages/BookingSuccessPage";

import OrderTrackingPage from "./pages/OrderTrackingPage";
import ProfilePage from "./pages/ProfilePage";

import MyBoxesPage from "./pages/MyBoxesPage";
import BoxContentsPage from "./pages/BoxContentsPage";
import BookingSummaryPage from "./pages/BookingSummaryPage";

const SPLASH_STORAGE_KEY = "kango_splash_seen";

function ScrollToTop() {
  const { pathname, hash } = useLocation();

  useEffect(() => {
    if (hash) {
      const target = document.querySelector(hash);
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    window.scrollTo({
      top: 0,
      left: 0,
      behavior: "instant",
    });

    const mainEl = document.querySelector("main");
    if (mainEl) {
      mainEl.scrollTo({ top: 0, left: 0, behavior: "instant" });
    }
  }, [pathname, hash]);

  return null;
}

function SplashGate() {
  const location = useLocation();
  const [showSplash, setShowSplash] = useState(() => {
    if (typeof window === "undefined") return false;
    const isMobile = window.innerWidth < 768;
    const alreadySeen = sessionStorage.getItem(SPLASH_STORAGE_KEY) === "true";
    return isMobile && !alreadySeen && location.pathname === "/";
  });

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setShowSplash(false);
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  if (!showSplash) return null;

  return (
    <MobileSplashScreen
      redirectTo="/"
      duration={2200}
      onComplete={() => {
        sessionStorage.setItem(SPLASH_STORAGE_KEY, "true");
        setShowSplash(false);
      }}
    />
  );
}

export default function App() {
  return (
    <AppProviders>
      <ScrollToTop />
      <SplashGate />
      <Routes>
        <Route element={<MainLayout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/booking" element={<BookingPage />} />
          <Route path="/our-services" element={<ServicesPage />} />
          <Route path="/booking-details" element={<BookingDetailsPage />} />
          <Route path="/booking-success" element={<BookingSuccessPage />} />
          <Route path="/order-tracking" element={<OrderTrackingPage />} />
          <Route path="/my-boxes" element={<MyBoxesPage />} />
          <Route path="/my-boxes/:boxId" element={<BoxContentsPage />} />
          <Route path="/booking-summary" element={<BookingSummaryPage />} />
        </Route>
      </Routes>
    </AppProviders>
  );
}