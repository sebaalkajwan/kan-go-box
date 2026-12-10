import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { MapPin } from "lucide-react";
import logo from "../../assets/logoo.svg";

export default function MobileSplashScreen({
  logoSrc,
  logoAlt = "Kan GO Box",
  redirectTo = "/",
  duration = 2200,
  onComplete,
}) {
  const navigate = useNavigate();
  const [progress, setProgress] = useState(24);
  const [isVisible, setIsVisible] = useState(true);
  const resolvedLogo = logoSrc || logo;

  useEffect(() => {
    const startTime = Date.now();

    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const nextProgress = Math.min(
        100,
        Math.round(24 + (elapsed / duration) * 76)
      );
      setProgress(nextProgress);
    }, 50);

    const finishTimer = setTimeout(() => {
      setProgress(100);
      setIsVisible(false);

      if (typeof onComplete === "function") {
        onComplete();
      }

      if (redirectTo) {
        navigate(redirectTo, { replace: true });
      }
    }, duration);

    return () => {
      clearInterval(progressInterval);
      clearTimeout(finishTimer);
    };
  }, [duration, navigate, onComplete, redirectTo]);

  if (!isVisible) return null;

  return (
    <div
      dir="rtl"
      className="fixed inset-0 z-[9999] flex md:hidden flex-col justify-between bg-[#F4F6FA] font-[Cairo,sans-serif] overflow-hidden select-none"
    >
      {/* الجزء العلوي */}
      <div className="flex-1 flex flex-col items-center justify-center px-6 pt-4 pb-2 text-center">
        {/* رسم الصناديق والمسارات */}
        <div className="relative mb-3 w-full max-w-[320px] h-[175px] flex items-center justify-center">
          <svg
            viewBox="0 0 360 210"
            className="w-full h-full"
            fill="none"
            aria-hidden="true"
          >
            <path
              d="M78 52 L175 96 L278 48"
              stroke="#94A3B8"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <path
              d="M74 148 L175 112 L286 154"
              stroke="#94A3B8"
              strokeWidth="1.2"
              strokeDasharray="4 4"
            />
            <path
              d="M175 56 L175 152"
              stroke="#CBD5E1"
              strokeWidth="1.1"
              strokeDasharray="3 4"
            />

            <g transform="translate(46, 26)">
              <polygon
                points="24,0 48,12 24,24 0,12"
                fill="#FFFFFF"
                stroke="#64748B"
                strokeWidth="1.25"
              />
              <polygon
                points="0,12 24,24 24,46 0,34"
                fill="#EEF2F6"
                stroke="#64748B"
                strokeWidth="1.25"
              />
              <polygon
                points="24,24 48,12 48,34 24,46"
                fill="#E2E8F0"
                stroke="#64748B"
                strokeWidth="1.25"
              />
              <line
                x1="12"
                y1="18"
                x2="12"
                y2="40"
                stroke="#94A3B8"
                strokeWidth="1"
              />
              <line
                x1="18"
                y1="21"
                x2="18"
                y2="43"
                stroke="#94A3B8"
                strokeWidth="1"
              />
            </g>

            <g transform="translate(262, 22)">
              <polygon
                points="26,0 52,13 26,26 0,13"
                fill="#FFFFFF"
                stroke="#64748B"
                strokeWidth="1.25"
              />
              <polygon
                points="0,13 26,26 26,50 0,37"
                fill="#EEF2F6"
                stroke="#64748B"
                strokeWidth="1.25"
              />
              <polygon
                points="26,26 52,13 52,37 26,50"
                fill="#E2E8F0"
                stroke="#64748B"
                strokeWidth="1.25"
              />
              <line
                x1="13"
                y1="20"
                x2="13"
                y2="44"
                stroke="#94A3B8"
                strokeWidth="1"
              />
              <line
                x1="19"
                y1="23"
                x2="19"
                y2="47"
                stroke="#94A3B8"
                strokeWidth="1"
              />
            </g>

            <g transform="translate(212, 74)">
              <polygon
                points="24,0 48,12 24,24 0,12"
                fill="#F8FAFC"
                stroke="#94A3B8"
                strokeWidth="1.15"
              />
              <polygon
                points="0,12 24,24 24,45 0,33"
                fill="#E2E8F0"
                stroke="#94A3B8"
                strokeWidth="1.15"
              />
              <polygon
                points="24,24 48,12 48,33 24,45"
                fill="#CBD5E1"
                stroke="#94A3B8"
                strokeWidth="1.15"
              />
            </g>

            <g transform="translate(42, 126)">
              <polygon
                points="23,0 46,11.5 23,23 0,11.5"
                fill="#FFFFFF"
                stroke="#64748B"
                strokeWidth="1.25"
              />
              <polygon
                points="0,11.5 23,23 23,44 0,32.5"
                fill="#EEF2F6"
                stroke="#64748B"
                strokeWidth="1.25"
              />
              <polygon
                points="23,23 46,11.5 46,32.5 23,44"
                fill="#E2E8F0"
                stroke="#64748B"
                strokeWidth="1.25"
              />
              <line
                x1="11.5"
                y1="17"
                x2="11.5"
                y2="38"
                stroke="#94A3B8"
                strokeWidth="1"
              />
              <line
                x1="17"
                y1="20"
                x2="17"
                y2="41"
                stroke="#94A3B8"
                strokeWidth="1"
              />
            </g>

            <g transform="translate(274, 134)">
              <polygon
                points="21,0 42,10.5 21,21 0,10.5"
                fill="#F8FAFC"
                stroke="#94A3B8"
                strokeWidth="1.15"
              />
              <polygon
                points="0,10.5 21,21 21,40 0,29.5"
                fill="#E2E8F0"
                stroke="#94A3B8"
                strokeWidth="1.15"
              />
              <polygon
                points="21,21 42,10.5 42,29.5 21,40"
                fill="#CBD5E1"
                stroke="#94A3B8"
                strokeWidth="1.15"
              />
            </g>

            <g transform="translate(136, 102)">
              <polygon
                points="38,0 76,19 38,38 0,19"
                fill="#FFFFFF"
                stroke="#334155"
                strokeWidth="1.5"
              />
              <polygon
                points="0,19 38,38 38,72 0,53"
                fill="#F1F5F9"
                stroke="#334155"
                strokeWidth="1.5"
              />
              <polygon
                points="38,38 76,19 76,53 38,72"
                fill="#E2E8F0"
                stroke="#334155"
                strokeWidth="1.5"
              />
              <line
                x1="14"
                y1="26"
                x2="14"
                y2="60"
                stroke="#475569"
                strokeWidth="1.15"
              />
              <line
                x1="22"
                y1="30"
                x2="22"
                y2="64"
                stroke="#475569"
                strokeWidth="1.15"
              />
              <line
                x1="30"
                y1="34"
                x2="30"
                y2="68"
                stroke="#475569"
                strokeWidth="1.15"
              />
            </g>

            <g transform="translate(142, 48)">
              <polygon
                points="33,0 66,16.5 33,33 0,16.5"
                fill="#FFFFFF"
                stroke="#334155"
                strokeWidth="1.5"
              />
              <polygon
                points="0,16.5 33,33 33,61 0,44.5"
                fill="#F8FAFC"
                stroke="#334155"
                strokeWidth="1.5"
              />
              <polygon
                points="33,33 66,16.5 66,44.5 33,61"
                fill="#E2E8F0"
                stroke="#334155"
                strokeWidth="1.5"
              />
              <line
                x1="12"
                y1="22.5"
                x2="12"
                y2="50.5"
                stroke="#475569"
                strokeWidth="1.15"
              />
              <line
                x1="19"
                y1="26"
                x2="19"
                y2="54"
                stroke="#475569"
                strokeWidth="1.15"
              />
              <line
                x1="26"
                y1="29.5"
                x2="26"
                y2="57.5"
                stroke="#475569"
                strokeWidth="1.15"
              />
            </g>
          </svg>

          <span className="absolute top-1 right-28 flex h-6 w-6 items-center justify-center rounded-full bg-[#F4F6FA] text-[#64748B]">
            <MapPin size={14} />
          </span>
          <span className="absolute top-16 left-11 flex h-6 w-6 items-center justify-center rounded-full bg-[#F4F6FA] text-[#64748B]">
            <MapPin size={13} />
          </span>
          <span className="absolute bottom-7 right-24 flex h-6 w-6 items-center justify-center rounded-full bg-[#F4F6FA] text-[#64748B]">
            <MapPin size={13} />
          </span>
        </div>

        {/* اللوغو بحجم كبير وواضح */}
        <div className="mb-3 flex items-center justify-center min-h-[125px]">
          {resolvedLogo && (
            <img
              src={resolvedLogo}
              alt={logoAlt}
              className="w-[220px] sm:w-[250px] h-[125px] sm:h-[140px] object-contain scale-125"
            />
          )}
        </div>

        {/* العبارة الرئيسية */}
        <p className="text-[17px] font-bold text-[#334155] leading-7">
          أمان شحنتك ووقتك مسؤوليتنا
        </p>
      </div>

      {/* الجزء السفلي الأزرق الداكن مع الموجة الصفراء */}
      <div className="relative w-full mt-2">
        <svg
          viewBox="0 0 1440 130"
          className="block w-full h-14 -mb-px"
          preserveAspectRatio="none"
          aria-hidden="true"
        >
          <path
            d="M0,45 C360,120 1080,-15 1440,58 L1440,130 L0,130 Z"
            fill="#FDD21E"
          />
          <path
            d="M0,60 C360,132 1080,2 1440,74 L1440,130 L0,130 Z"
            fill="#05165E"
          />
        </svg>

        <div className="bg-[#05165E] px-7 pt-5 pb-7 text-center text-white">
          <div className="mx-auto w-full max-w-[300px] h-2.5 rounded-full bg-[#0C1F6E] overflow-hidden p-[2px] border border-white/15">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#FDD21E] via-[#FACC15] to-[#F59E0B] transition-all duration-100"
              style={{ width: `${progress}%` }}
            />
          </div>

          <p className="mt-4 text-[14px] font-bold text-white">
            جاري تحميل التطبيق...
          </p>

          <div className="mt-12 space-y-1 text-[11px] text-white/75">
            <p>حلول نقل ذكية وآمنة</p>
            <p>© Kan GO Box</p>
          </div>
        </div>
      </div>
    </div>
  );
}