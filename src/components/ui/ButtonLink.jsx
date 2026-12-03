import { Link } from "react-router-dom";
import { HashLink } from "react-router-hash-link";

export default function ButtonLink({
  children,
  href = "/",
  variant = "primary",
  size = "md",
  fullWidth = false,
  hash = false,
  smooth = true,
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
  };

  const sizes = {
    sm: "px-4 py-2 text-xs",
    md: "px-6 py-3 text-sm",
    lg: "px-8 py-3.5 text-base",
  };

  const classes = `
    inline-flex items-center justify-center gap-2
    rounded-lg font-semibold
    transition-all duration-300
    ${variants[variant] || variants.primary}
    ${sizes[size] || sizes.md}
    ${fullWidth ? "w-full" : ""}
    ${className}
  `;

  if (hash) {
    return (
      <HashLink
        to={href}
        smooth={smooth}
        className={classes}
        {...props}
      >
        {children}
      </HashLink>
    );
  }

  return (
    <Link to={href} className={classes} {...props}>
      {children}
    </Link>
  );
}
