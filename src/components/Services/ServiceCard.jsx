import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import Button from '../Button/Button';
import Card from '../Card/Card';
import ServiceBadge from './ServiceBadge';

export default function ServiceCard({
  badge,
  badgeVariant = 'info',
  metaLabel,
  title,
  image,
  imageAlt,
  description,
  highlights = [],
  to = '/booking',
  ctaLabel = 'تفاصيل الخدمة',
}) {
  return (
    <Card className="h-full rounded-[24px] p-6 sm:p-8 border border-[#C5C6CF]/30 bg-gradient-to-b from-white to-[#EFF4FF]/40 shadow-[0_1px_2px_0_rgba(0,0,0,0.05)] flex flex-col justify-between gap-5">
      <div className="flex flex-col gap-4 min-w-0">
        {/* رأس البطاقة بارتفاع موحّد لتثبيت موقع الصور في كل البطاقات */}
        <div className="h-[80px] flex flex-col justify-between gap-2 min-w-0">
          <div className="flex items-center justify-between gap-2 min-w-0">
            {badge && (
              <ServiceBadge variant={badgeVariant} className="py-1.5">
                {badge}
              </ServiceBadge>
            )}
            {metaLabel && (
              <span className="text-[12px] font-semibold leading-[16px] text-black truncate">
                {metaLabel}
              </span>
            )}
          </div>

          <h3 className="text-[#64748B] text-[20px] font-bold leading-[27.5px] text-right line-clamp-2">
            {title}
          </h3>
        </div>

        {/* حاوية الصورة بارتفاع وموقع ثابتين تماماً */}
        <div className="w-full h-[179px] rounded-[16px] overflow-hidden border border-[#C5C6CF]/30 bg-surface shrink-0">
          <img
            src={image}
            alt={imageAlt || title}
            className="w-full h-full object-cover"
          />
        </div>

        {/* الوصف */}
        <p className="text-black text-[14px] font-normal leading-[22.75px] text-right">
          {description}
        </p>

        {/* قائمة المزايا */}
        {highlights.length > 0 && (
          <ul className="flex flex-col gap-2.5 pt-1">
            {highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-right text-[12px] font-medium leading-[16px] text-black"
              >
                <CheckCircle2
                  size={16}
                  className="text-[#F59E0B] shrink-0"
                />
                <span className="min-w-0">{item}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      {/* زر الإجراء */}
      <div className="pt-2">
        <Button
          to="/ServiceDetailsPage"
          variant="accent"
          className="w-full h-[44px] rounded-[12px] text-[14px] font-bold text-white"
        >
          <span>{ctaLabel}</span>
          <ArrowLeft size={16} />
        </Button>
      </div>
    </Card>
  );
}