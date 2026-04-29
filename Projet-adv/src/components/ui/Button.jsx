export default function Button({
  children,
  className = "",
  icon: Icon,
  size = "md",
  variant = "primary",
  ...props
}) {
  const sizes = {
    sm: "h-9 px-4 text-sm",
    md: "h-11 px-5 text-sm",
    lg: "h-12 px-6 text-base",
  };

  const variants = {
    primary: "bg-primary text-white hover:bg-[#021c39]",
    secondary: "bg-secondary text-white hover:bg-[#005959]",
    ghost: "bg-transparent text-primary hover:bg-primary/5",
    soft: "bg-[#fff4dd] text-primary hover:bg-[#ffe8b6]",
    light: "bg-white text-primary hover:bg-slate-50",
  };

  return (
    <button
      className={`inline-flex items-center justify-center gap-2 rounded-xl font-label font-semibold transition ${sizes[size]} ${variants[variant]} ${className}`}
      {...props}
    >
      {children}
      {Icon ? <Icon size={16} /> : null}
    </button>
  );
}
