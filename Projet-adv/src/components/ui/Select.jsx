export default function Select({ className = "", label, children, ...props }) {
  return (
    <label className="block space-y-2">
      {label ? (
        <span className="font-label text-[11px] font-semibold uppercase tracking-[0.18em] text-soft">
          {label}
        </span>
      ) : null}
      <select
        className={`h-12 w-full rounded-xl border border-line bg-[#f4f5f6] px-4 font-label text-sm outline-none transition focus:border-primary focus:bg-white ${className}`}
        {...props}
      >
        {children}
      </select>
    </label>
  );
}
