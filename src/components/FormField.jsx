export default function FormField({
  label,
  icon: Icon,
  type = "text",
  placeholder = "",
  value,
  onChange,
  name,
  className = "",
  rows = 3,
}) {
  return (
    <div className={`w-full flex flex-col gap-2 ${className}`} dir="rtl">
      <label
        htmlFor={name}
        className="flex items-center gap-1.5 text-sm font-bold text-text-primary"
      >
        {Icon && <Icon size={15} />}
        <span>{label}</span>
      </label>

      {type === "textarea" ? (
        <textarea
          id={name}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          rows={rows}
          className="w-full rounded-xl border border-surface bg-white px-4 py-3 text-sm text-text-primary placeholder:text-text-secondary/60 outline-none focus:border-primary resize-none"
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="w-full h-[46px] rounded-xl border border-surface bg-white px-4 text-sm text-text-primary placeholder:text-text-secondary/60 outline-none focus:border-primary"
        />
      )}
    </div>
  );
}
