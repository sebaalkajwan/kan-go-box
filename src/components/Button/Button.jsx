import { Link } from 'react-router-dom';

const VARIANTS = {
  primary: 'bg-[#0017B2] text-white hover:bg-[#001399]',
  accent: 'bg-[#FDD21E] text-white hover:bg-[#eac115]',
  outline: 'border border-[#0017B2] text-[#0017B2] bg-transparent hover:bg-[#0017B2]/5',
};

export default function Button({
  children,
  to,
  variant = 'primary',
  className = '',
  type = 'button',
  onClick,
  ...props
}) {
  const baseStyles =
    'inline-flex items-center justify-center h-[44px] px-[24px] py-[10px] rounded-[8px] font-[Cairo] font-bold text-[16px] leading-[24px] transition-colors duration-200 cursor-pointer whitespace-nowrap';

  const combinedClasses = `${baseStyles} ${VARIANTS[variant] || VARIANTS.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} className={combinedClasses} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={combinedClasses} {...props}>
      {children}
    </button>
  );
}