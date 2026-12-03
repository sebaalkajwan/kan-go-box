import { useState, useEffect } from "react";

const STORAGE_KEY = "kango_booking";

const initialBooking = {
  housingType: "apartment1",

  quantities: {
    1: 8,
    2: 8,
    3: 8,
  },

  selectedServices: [],
  bubbleWrap: true,
  protectiveLabels: false,

  formData: {
    fullName: "",
    phone: "",
    date: "",
    time: "",
    from: "",
    to: "",
    notes: "",
  },

  orderId: null,
  paymentMethod: "الدفع عند الاستلام",
};

export default function useBookingStorage() {
  const [booking, setBooking] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);

      return saved
        ? { ...initialBooking, ...JSON.parse(saved) }
        : initialBooking;
    } catch {
      return initialBooking;
    }
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(booking));
  }, [booking]);

  const updateBooking = (updates) => {
    setBooking((prev) => ({
      ...prev,
      ...updates,
    }));
  };

  const updateFormData = (updates) => {
    setBooking((prev) => ({
      ...prev,
      formData: {
        ...prev.formData,
        ...updates,
      },
    }));
  };

  const confirmBooking = () => {
    const orderId = `KGB-${Math.floor(10000 + Math.random() * 90000)}`;

    updateBooking({
      orderId,
      createdAt: new Date().toISOString(),
      status: "confirmed",
    });

    return orderId;
  };

  return {
    booking,
    updateBooking,
    updateFormData,
    confirmBooking,
  };
}
