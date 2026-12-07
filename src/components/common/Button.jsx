import { Link } from "react-router-dom";

export default function Button({
  variant = "primary",
  size = "md",
  to,
  type = "button",
  className = "",
  loading = false,
  disabled = false,
  children,
  ...props
}) {
  const classes = `sz-btn sz-btn--${variant} sz-btn--${size} ${className}`.trim();

  if (to) {
    return (
      <Link to={to} className={classes} aria-disabled={disabled || undefined} {...props}>
        {children}
      </Link>
    );
  }

  return (
    <button
      type={type}
      className={classes}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      {...props}
    >
      {children}
    </button>
  );
}
