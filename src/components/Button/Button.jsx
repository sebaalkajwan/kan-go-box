import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-[#0017B2] text-[#FFFFFF] hover:bg-[#0017B2]/90',
  accent:
    'bg-[#FDD21E]  text-[#FFFFFF] hover:opacity-90',
  outline:
    'bg-[#FFFFFF] text-[#0017B2] border border-[#0017B2] hover:bg-[#0017B2]/5',
};

export default function Button({
  to,
  type = 'button',
  variant = 'primary',
  className = '',
  onClick,
  children,
}) {
  const classes = `h-[44px] px-[24px] py-[10px] rounded-[8px] font-[Cairo] font-bold text-[15px] leading-[24px] inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all cursor-pointer ${VARIANTS[variant] || VARIANTS.primary} ${className}`;

  if (to) {
    return (
      <Link to={to} onClick={onClick} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={classes}>
      {children}
    </button>
  );
}