import { Link } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import Card from '../Card/Card';
import ServiceBadge from './ServiceBadge';

export default function ServiceCard({
  id,
  badge,
  badgeVariant = 'info',
  metaLabel,
  title,
  image,
  imageAlt,
  description,
  highlights = [],
  to,
  serviceData = null,
}) {
  const targetPath = to || (id ? `/services/${id}` : '/services');

  return (
    <Link
      to={targetPath}
      state={serviceData ? { serviceData } : undefined}
      className="block h-full group focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-[24px]"
    >
      <Card
        style={{
          boxShadow: '0 4px 20px -4px rgba(15, 32, 66, 0.06)',
        }}
        className="h-full rounded-[24px] p-6 sm:p-7 border border-[#E2E8F0]/80 bg-gradient-to-b from-white to-[#F8FAFC] transition-transform duration-200 group-hover:-translate-y-0.5 flex flex-col justify-between gap-4 min-w-0"
      >
        <div className="flex flex-col gap-4 min-w-0">
          {/* رأس البطاقة */}
          <div className="flex flex-col justify-between gap-2 min-w-0">
            <div className="flex items-center justify-between gap-2 min-w-0">
              {badge && (
                <ServiceBadge variant={badgeVariant} className="py-1 px-3 text-[12px] font-semibold shrink-0">
                  {badge}
                </ServiceBadge>
              )}
              {metaLabel && (
                <span className="text-[12px] font-semibold leading-[18px] text-text-primary truncate">
                  {metaLabel}
                </span>
              )}
            </div>

            <h3 className="text-text-secondary text-[18px] sm:text-[19px] font-bold leading-[28px] text-right break-words">
              {title}
            </h3>
          </div>

          {/* حاوية الصورة */}
          <div className="w-full h-[185px] sm:h-[195px] rounded-[16px] overflow-hidden border border-[#E2E8F0] bg-surface shrink-0">
            <img
              src={image}
              alt={imageAlt || title}
              className="w-full h-full object-cover object-center"
            />
          </div>

          {/* الوصف */}
          <p className="text-text-primary text-[15px] sm:text-[16px] font-normal leading-[22px] text-right break-words">
            {description}
          </p>

          {/* قائمة المزايا */}
          {highlights.length > 0 && (
            <ul className="flex flex-col gap-2 pt-1 min-w-0">
              {highlights.map((item, idx) => (
                <li
                  key={`${item}-${idx}`}
                  className="flex items-start gap-2 text-right text-[14px] font-medium leading-[18px] text-text-primary min-w-0"
                >
                  <CheckCircle2
                    size={16}
                    className="text-[#FEA619] shrink-0 mt-0.5"
                  />
                  <span className="min-w-0 break-words">{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Card>
    </Link>
  );
}