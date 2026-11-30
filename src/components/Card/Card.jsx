export default function Card({ children, className = '' }) {
  return (
    <div
      className={`min-w-0 bg-white rounded-[12px] border border-surface font-sans ${className}`}
    >
      {children}
    </div>
  );
}