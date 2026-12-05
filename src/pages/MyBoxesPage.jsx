import { useMemo, useState } from "react";
import {
  Package,
  CheckCircle2,
  Archive,
  Truck,
  Search,
  QrCode,
  CalendarDays,
  Clock,
  ArrowLeft,
  Plus,
} from "lucide-react";

import { myBoxes as initialBoxes } from "../constants/myBoxesData";
import BoxManagementModal from "../components/Booking/BoxManagementModal";

const filters = ["الكل", "محجوزة", "قيد التجهيز", "قيد النقل", "تم التسليم"];

const statusStyles = {
  "قيد النقل": "bg-[#EAF3FF] text-[#3985C9]",
  محجوز: "bg-[#FFF6D8] text-[#C69A19]",
  "قيد التجهيز": "bg-[#F1EDFF] text-[#8064C7]",
  "تم التسليم": "bg-[#E5F5EF] text-[#26966C]",
};

function StatCard({ title, value, icon: Icon, color }) {
  return (
    <div className="flex items-center justify-between rounded-2xl border border-[#E9EDF3] bg-white p-5 shadow-sm">
      <div>
        <p className="mb-2 text-sm text-[#8B95A5]">{title}</p>
        <p className="text-2xl font-bold text-[#172033]">{value}</p>
      </div>

      <div className={`rounded-xl p-3 ${color}`}>
        <Icon size={23} />
      </div>
    </div>
  );
}

export default function MyBoxesPage() {
  const [boxes, setBoxes] = useState(initialBoxes);
  const [activeFilter, setActiveFilter] = useState("الكل");
  const [search, setSearch] = useState("");
  const [selectedBox, setSelectedBox] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const stats = useMemo(
    () => [
      {
        title: "إجمالي الصناديق",
        value: boxes.length,
        icon: Package,
        color: "bg-[#EEF3FF] text-[#315FC0]",
      },
      {
        title: "قيد النقل",
        value: boxes.filter((box) => box.status === "قيد النقل").length,
        icon: Truck,
        color: "bg-[#EEF6FF] text-[#3985C9]",
      },
      {
        title: "المحجوزة",
        value: boxes.filter((box) => box.status === "محجوز").length,
        icon: Archive,
        color: "bg-[#F1EDFF] text-[#8064C7]",
      },
      {
        title: "تم التسليم",
        value: boxes.filter((box) => box.status === "تم التسليم").length,
        icon: CheckCircle2,
        color: "bg-[#E5F5EF] text-[#26966C]",
      },
    ],
    [boxes],
  );

  const filteredBoxes = boxes.filter((box) => {
    const matchesSearch = box.name.includes(search) || box.id.includes(search);

    const matchesFilter =
      activeFilter === "الكل" ||
      box.status === activeFilter ||
      (activeFilter === "محجوزة" && box.status === "محجوز");

    return matchesSearch && matchesFilter;
  });

  const openDetails = (box) => {
    setSelectedBox(box);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setIsModalOpen(false);
    setSelectedBox(null);
  };

  const saveBox = (updatedBox) => {
    setBoxes((current) =>
      current.map((box) => (box.id === updatedBox.id ? updatedBox : box)),
    );
  };

  const deleteBox = (boxId) => {
    setBoxes((current) => current.filter((box) => box.id !== boxId));
  };

  return (
    <main
      className="min-h-screen bg-[#F8F9FC] px-4 py-10 sm:px-8 lg:px-14"
      dir="rtl"
    >
      <div className="mx-auto max-w-[1300px]">
        {/* Page Header */}
        <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-[#172033]">إدارة صناديقي</h1>
            <p className="mt-2 text-sm text-[#9AA3B2]">
              تابع صناديقك واطّلع على حالتها وتفاصيلها
            </p>
          </div>

          <button className="flex items-center gap-2 rounded-full bg-[#FDD21E] px-5 py-3 text-sm font-bold text-[#172033] transition hover:bg-[#F4C500]">
            <Plus size={17} />
            إضافة صندوق جديد
          </button>
        </div>

        {/* Statistics */}
        <div className="mb-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>

        {/* Filters and Search */}
        <div className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <button
                key={filter}
                onClick={() => setActiveFilter(filter)}
                className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition ${
                  activeFilter === filter
                    ? "border-[#0017B2] bg-[#0017B2] text-white"
                    : "border-[#E9EDF3] bg-white text-[#7D8797] hover:border-[#0017B2]"
                }`}
              >
                {filter}
              </button>
            ))}
          </div>

          <div className="relative w-full lg:max-w-[280px]">
            <Search
              size={18}
              className="absolute right-4 top-1/2 -translate-y-1/2 text-[#A0A9B7]"
            />

            <input
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="ابحث عن صندوق..."
              className="w-full rounded-full border border-[#E9EDF3] bg-white py-3 pr-11 pl-4 text-sm outline-none focus:border-[#2A8FE7]"
            />
          </div>
        </div>

        {/* Boxes List */}
        <div className="space-y-4">
          {filteredBoxes.map((box) => (
            <div
              key={box.id}
              className="flex flex-col gap-5 rounded-2xl border border-[#E9EDF3] bg-white p-5 shadow-sm transition hover:shadow-md md:flex-row md:items-center md:justify-between"
            >
              {/* Box Information */}
              <div className="flex items-center gap-4">
                <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-xl bg-[#F1F4F8] text-[#172033]">
                  <QrCode size={34} />
                </div>

                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-bold text-[#172033]">{box.name}</h3>

                    <span className="text-xs text-[#A0A9B7]">{box.id}</span>
                  </div>

                  <div className="mt-2 flex flex-wrap gap-2">
                    <span className="rounded-full bg-[#EAF3FF] px-3 py-1 text-xs font-semibold text-[#3985C9]">
                      صندوق نقل
                    </span>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        statusStyles[box.status] || "bg-gray-100 text-gray-600"
                      }`}
                    >
                      {box.status}
                    </span>
                  </div>
                </div>
              </div>

              {/* Dates */}
              <div className="grid grid-cols-2 gap-4 text-xs text-[#8B95A5] md:flex md:gap-8">
                <div>
                  <p className="mb-2 flex items-center gap-1">
                    <CalendarDays size={14} />
                    تاريخ التسليم
                  </p>
                  <p className="font-bold text-[#172033]">{box.deliveryDate}</p>
                </div>

                <div>
                  <p className="mb-2 flex items-center gap-1">
                    <Clock size={14} />
                    موعد الاستلام
                  </p>
                  <p className="font-bold text-[#172033]">{box.pickupDate}</p>
                </div>
              </div>

              {/* Details Button */}
              <button
                onClick={() => openDetails(box)}
                className="flex items-center justify-center gap-2 rounded-xl bg-[#101FA5] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#0017B2]"
              >
                تتبع التفاصيل
                <ArrowLeft size={17} />
              </button>
            </div>
          ))}

          {filteredBoxes.length === 0 && (
            <div className="rounded-2xl border border-[#E9EDF3] bg-white p-12 text-center">
              <Package size={40} className="mx-auto mb-3 text-[#A0A9B7]" />
              <p className="font-semibold text-[#64748B]">
                لا توجد صناديق مطابقة للبحث
              </p>
            </div>
          )}
        </div>
      </div>

      {/* Details Modal */}
      <BoxManagementModal
        isOpen={isModalOpen}
        onClose={closeModal}
        box={selectedBox}
        boxes={boxes}
        onSave={saveBox}
        onDelete={deleteBox}
      />
    </main>
  );
}
