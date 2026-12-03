export default function Button({
  children,
  type = "button",
  variant = "primary",
  size = "md",
  fullWidth = false,
  isLoading = false,
  disabled = false,
  className = "",
  ...props
}) {
  const variants = {
    primary:
      "bg-brand-500 text-white hover:bg-brand-700",
    secondary:
      "bg-brand-900 text-white hover:bg-brand-700",
    outline:
      "border border-brand-500 text-brand-700 hover:bg-brand-500 hover:text-white",
    light:
      "bg-white text-brand-900 hover:bg-background",
    "light-outline":
      "border border-white/60 text-white hover:bg-white hover:text-brand-900",
    danger:
      "bg-red-600 text-white hover:bg-red-700",
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-3.5 text-base",
  };

  return (
    <button
      type={type}
      disabled={disabled || isLoading}
      className={`
        inline-flex items-center justify-center gap-2
        cursor-pointer
        rounded-lg font-semibold
        transition-all duration-300
        focus:outline-none focus:ring-2 focus:ring-brand-500/30
        disabled:pointer-events-none disabled:opacity-50
        ${variants[variant] || variants.primary}
        ${sizes[size] || sizes.md}
        ${fullWidth ? "w-full" : ""}
        ${className}
      `}
      {...props}
    >
      {isLoading && (
        <i className="fas fa-spinner fa-spin" aria-hidden="true" />
      )}

      {children}
    </button>
  );
}
