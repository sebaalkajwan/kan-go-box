import { Routes, Route } from "react-router-dom";

import AppProviders from "./app/providers/AppProviders";
import MainLayout from "./layouts/MainLayout";

import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import BookingPage from "./pages/BookingPage";
import ServicesPage from "./pages/ServicesPage";
import BookingDetailsPage from "./pages/BookingDetailsPage";
import BookingSuccessPage from "./pages/BookingSuccessPage";
<<<<<<< HEAD
import OrderTrackingPage from "./pages/OrderTrackingPage";
import ProfilePage from "./pages/ProfilePage";
=======
import MyBoxesPage from "./pages/MyBoxesPage";
>>>>>>> origin/mari-work

export default function App() {
  return (
    <AppProviders>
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
<<<<<<< HEAD
          <Route path="/order-tracking" element={<OrderTrackingPage />} />
=======

          {/* صفحة صناديقي */}
          <Route path="/my-boxes" element={<MyBoxesPage />} />
>>>>>>> origin/mari-work
        </Route>
      </Routes>
    </AppProviders>
  );
}