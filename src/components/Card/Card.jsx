export default function Card({ children, className = '' }) {
  return (
    <div
      className={`bg-[#FFFFFF] rounded-[12px] border border-gray-100/80 ${className}`}
    >
      {children}
    </div>
  );
}