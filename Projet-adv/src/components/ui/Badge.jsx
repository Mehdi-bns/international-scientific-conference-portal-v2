const styles = {
  navy: "bg-primary/10 text-primary",
  teal: "bg-secondary/10 text-secondary",
  gold: "bg-[#fff4dd] text-[#966200]",
  green: "bg-emerald-100 text-emerald-700",
  gray: "bg-slate-100 text-slate-600",
  red: "bg-rose-100 text-rose-700",
};

export default function Badge({ children, tone = "navy", className = "" }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 font-label text-[11px] font-semibold uppercase tracking-wide ${styles[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
