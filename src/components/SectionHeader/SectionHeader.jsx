export default function SectionHeader({
  title,
  subtitle,
  className = '',
}) {
  return (
    <div
      className={`w-full max-w-[672px] mx-auto flex flex-col items-center text-center gap-[12px] font-[Cairo] ${className}`}
    >
      <div className="inline-flex flex-col items-center gap-2">
        <h2 className="text-2xl sm:text-[32px] font-bold text-[#0017B2] leading-tight">
          {title}
        </h2>
        <span
          aria-hidden="true"
          className="w-10 h-[3px] rounded-full bg-[#FDD21E]"
        />
      </div>

      {subtitle && (
        <p className="w-full max-w-[379px] min-h-[24px] text-[16px] font-medium leading-[24px] text-[#4B5563]">
          {subtitle}
        </p>
      )}
    </div>
  );
}