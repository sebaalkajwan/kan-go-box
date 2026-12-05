import { Box, Shirt, Package } from "lucide-react";

// أنواع الصناديق
export const boxes = [
  {
    id: 1,
    name: "صندوق Kan Go Box القياسي",
    description: "مناسب للأغراض المنزلية والمقتنيات اليومية",
    size: "50 × 40 × 40 سم",
    price: 30,
    icon: Box,
  },
  {
    id: 2,
    name: "صندوق الأدوات الهشة والزجاج",
    description: "حماية إضافية للأدوات القابلة للكسر",
    size: "50 × 40 × 50 سم",
    price: 40,
    icon: Package,
  },
  {
    id: 3,
    name: "صندوق الملابس المعلقة",
    description: "مصمم لنقل الملابس دون تجعد",
    size: "50 × 50 × 100 سم",
    price: 45,
    icon: Shirt,
  },
];

// الخدمات الإضافية
export const extraServices = [
  {
    id: 1,
    name: "خدمة التغليف الاحترافي",
    description: "تغليف المقتنيات لضمان سلامتها",
    price: 50,
  },
  {
    id: 2,
    name: "خدمة التعقيم",
    description: "تعقيم الصناديق قبل الاستخدام",
    price: 30,
  },
  {
    id: 3,
    name: "خدمة التوصيل والاستلام",
    description: "توصيل الصناديق إلى عنوانك واستلامها بعد الاستخدام",
    price: 150,
  },
  {
    id: 4,
    name: "خدمة تتبع الصناديق QR",
    description: "تتبع صناديقك باستخدام رمز QR",
    price: 20,
  },
];

// التوزيع التلقائي حسب نوع السكن
export const housingPresets = {
  apartment1: {
    name: "شقة غرفة وصالة",
    quantities: {
      1: 8,
      2: 3,
      3: 2,
    },
  },
  apartment2: {
    name: "شقة غرفتين",
    quantities: {
      1: 15,
      2: 6,
      3: 4,
    },
  },
  apartment3: {
    name: "شقة 3 غرف",
    quantities: {
      1: 25,
      2: 10,
      3: 7,
    },
  },
};
