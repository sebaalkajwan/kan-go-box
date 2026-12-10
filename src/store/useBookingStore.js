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

    // إحداثيات موقع الاستلام
    pickupLatitude: null,
    pickupLongitude: null,

    // إحداثيات موقع التسليم
    dropoffLatitude: null,
    dropoffLongitude: null,

    pickupFloor: 0,
    dropoffFloor: 0,
    roomsCount: 2,
  },

  estimate: null,
  orderId: null,
  bookingRecord: null,
  createdAt: null,
  status: null,
  paymentMethod: "الدفع عند الاستلام",
};

const useBookingStore = create(
  persist(
    (set) => ({
      ...initialBooking,

      updateBooking: (updates) =>
        set((state) => ({
          ...state,
          ...updates,
        })),

      updateFormData: (updates) =>
        set((state) => ({
          formData: {
            ...initialBooking.formData,
            ...state.formData,
            ...updates,
          },
        })),

      setEstimate: (estimate) => set({ estimate }),

      setBookingResult: ({ orderId, bookingRecord, status = "confirmed" }) =>
        set({
          orderId,
          bookingRecord: bookingRecord || null,
          createdAt: new Date().toISOString(),
          status,
        }),

      clearBooking: () => set(initialBooking),
    }),
    {
      name: "kango-booking",
    },
  ),
);

export default useBookingStore;
