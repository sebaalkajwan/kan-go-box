export default function ServiceBanner({
  image,
  imageAlt = 'فريق Kan Go Box ينظم الصناديق والأثاث',
  title = 'حلول متكاملة لنقل سهل ومريح',
  subtitle = 'اكتشف خدماتنا المصممة بعناية لتلبية جميع احتياجاتك السكنية والتجارية',
  className = '',
}) {
  return (
    <div
      dir="rtl"
      className={`relative w-full max-w-[1259px] mx-auto h-[280px] sm:h-[400px] lg:h-[560px] rounded-[16px] border border-[#E2E8F0] overflow-hidden font-sans select-none ${className}`}
    >
      {image && (
        <img
          src={image}
          alt={imageAlt}
          className="w-full h-full object-cover object-center"
        />
      )}

      {/* طبقة التدرج اللوني فوق الصورة */}
      <div
        aria-hidden="true"
        style={{
          background:
            'linear-gradient(180deg, rgba(14, 32, 66, 0.88) 0%, rgba(14, 32, 66, 0.60) 50%, rgba(14, 32, 66, 0.25) 100%)',
        }}
        className="absolute inset-0 z-10 pointer-events-none"
      />

      {/* محتوى البانر في المنتصف */}
      <div className="absolute inset-0 z-20 w-full h-full pt-[24px] pr-[10px] sm:pr-[24px] pb-[24px] pl-[24px] flex flex-col items-center justify-center text-center min-w-0">
        <div className="w-full max-w-[384px] lg:max-w-[670px] flex flex-col items-center justify-center gap-[8px] pb-[8px] min-w-0">
          <h2
            style={{ color: '#FFFFFF' }}
            className="w-full max-w-[384px] lg:max-w-[670px] font-sans text-[22px] sm:text-[34px] lg:text-[48px] font-bold leading-[30px] sm:leading-[40px] lg:leading-[56px] tracking-[0px] text-center break-words drop-shadow-sm"
          >
            {title}
          </h2>

          <p
            style={{ color: '#E2E8F0' }}
            className="w-full max-w-[384px] lg:max-w-[573px] font-sans text-[12px] sm:text-[16px] lg:text-[20px] font-normal leading-[18px] sm:leading-[22px] lg:leading-[26px] tracking-[0px] text-center break-words"
          >
            {subtitle}
          </p>
        </div>
      </div>
    </div>
  );
}