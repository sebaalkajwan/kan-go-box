import { Calendar } from 'lucide-react';
import Button from '../Button/Button';

export default function ServiceCtaBanner({
  badge = 'ابدأ خطوتك القادمة بكل هدوء',
  title = 'جاهز لتجربة نقل ذكية وبلا أي عناء؟',
  description = 'احجز باقة الصناديق المناسبة لمنزلك اليوم، ودع فريقنا المتخصص يتولى عنك كافة التفاصيل من الاستلام وحتى التسليم.',
  ctaLabel = 'احجز موعد نقلك الآن',
  to = '/booking',
  className = '',
}) {
  return (
    <div
      className={`w-full rounded-[24px] bg-[#0F2042] p-6 sm:p-10 lg:p-[56px] shadow-[0_8px_10px_-6px_rgba(0,0,0,0.1),0_20px_25px_-5px_rgba(0,0,0,0.1)] flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 lg:gap-8 min-w-0 ${className}`}
    >
      {/* النص والشارة */}
      <div className="flex flex-col items-start text-right gap-3 min-w-0">
        {badge && (
          <span className="inline-flex items-center justify-center rounded-full bg-[#FEA619]/20 px-3 py-1 font-sans text-[12px] font-bold leading-[16px] text-[#FFDDB8] whitespace-nowrap">
            {badge}
          </span>
        )}

        <h2 className="text-white font-sans text-[24px] sm:text-[32px] lg:text-[36px] font-bold leading-[34px] sm:leading-[40px] max-w-[545px]">
          {title}
        </h2>

        <p className="text-[#E5EAF2]/95 font-sans text-[14px] sm:text-[16px] font-normal leading-[22px] sm:leading-[24px] max-w-[600px]">
          {description}
        </p>
      </div>

{/* زر الدعوة لاتخاذ إجراء */}
      <div className="w-full lg:w-auto shrink-0">
        <Button
          to={to}
          variant="accent"
          className="w-full lg:w-auto min-w-[228px] h-[52px] px-[32px] py-[14px] rounded-[12px] !bg-[#FDD21E]  hover:!bg-[#FDD21E]/95 font-sans text-[14px] font-bold leading-[20px] gap-2"
        >
          <Calendar size={17} strokeWidth={2.2} className="shrink-0" />
          <span>{ctaLabel}</span>
        </Button>
      </div>
    </div>
  );
}