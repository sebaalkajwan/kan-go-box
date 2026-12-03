import { create } from "zustand";
import { persist } from "zustand/middleware";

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
  createdAt: null,
  status: null,
  paymentMethod: "الدفع عند الاستلام",
};

const useBookingStore = create(
  persist(
    (set) => ({
      ...initialBooking,

      // تحديث بيانات الحجز
      updateBooking: (updates) =>
        set((state) => ({
          ...state,
          ...updates,
        })),

      // تحديث بيانات الشخص والنقل
      updateFormData: (updates) =>
        set((state) => ({
          formData: {
            ...initialBooking.formData,
            ...state.formData,
            ...updates,
          },
        })),

      // تأكيد الحجز وإنشاء رقم الطلب
      confirmBooking: () => {
        const orderId = `KGB-${Math.floor(10000 + Math.random() * 90000)}`;

        set({
          orderId,
          createdAt: new Date().toISOString(),
          status: "confirmed",
        });

        return orderId;
      },

      // إعادة تعيين بيانات الحجز
      clearBooking: () => set(initialBooking),
    }),
    {
      name: "kango-booking",
    },
  ),
);

export default useBookingStore;
