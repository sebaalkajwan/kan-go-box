import { Link } from 'react-router-dom';

const VARIANTS = {
  primary:
    'bg-primary text-white hover:bg-primary/90',
  accent:
    'bg-accent text-white hover:opacity-90',
  outline:
    'bg-white text-primary border border-primary hover:bg-primary/5',
};

export default function Button({
  to,
  type = 'button',
  variant = 'primary',
  className = '',
  onClick,
  children,
}) {
  const classes = `min-w-0 h-[44px] px-[24px] py-[10px] rounded-[8px] font-sans font-bold text-[15px] leading-[24px] inline-flex items-center justify-center gap-2 whitespace-nowrap transition-all cursor-pointer ${VARIANTS[variant] || VARIANTS.primary} ${className}`;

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