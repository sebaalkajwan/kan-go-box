const BADGE_VARIANTS = {
  warning: 'bg-[#FFDDB8]/50 text-[#F59E0B]',
  info: 'bg-[#E5EEFF]/90 text-[#64748B]',
};

export default function ServiceBadge({
  children,
  variant = 'warning',
  className = '',
}) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full px-3 py-1 font-sans text-[12px] font-bold leading-[16px] tracking-[0.6px] whitespace-nowrap ${
        BADGE_VARIANTS[variant] || BADGE_VARIANTS.warning
      } ${className}`}
    >
      {children}
    </span>
  );
}