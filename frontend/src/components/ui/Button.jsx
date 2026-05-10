import { Loader2 } from "lucide-react";

export default function Button({
  children,
  onClick,
  variant = "primary", // primary, secondary, danger, outline
  size = "md", // sm, md, lg
  className = "",
  isLoading = false,
  disabled = false,
  icon: Icon,
  type = "button",
}) {
  const baseStyles =
    "inline-flex items-center justify-center font-medium transition-all duration-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-background disabled:opacity-50 disabled:cursor-not-allowed";

  const variants = {
    primary:
      "bg-gradient-to-r from-indigo-500 to-indigo-600 hover:from-indigo-400 hover:to-indigo-500 text-white shadow-lg shadow-indigo-500/25 focus:ring-indigo-500",
    secondary:
      "bg-surface-hover text-slate-200 hover:bg-slate-600 focus:ring-slate-500",
    danger:
      "bg-red-500 hover:bg-red-400 text-white shadow-lg shadow-red-500/25 focus:ring-red-500",
    outline:
      "bg-transparent border border-border text-slate-300 hover:bg-surface-hover focus:ring-slate-500",
  };

  const sizes = {
    sm: "px-3 py-1.5 text-sm gap-1.5",
    md: "px-4 py-2 text-sm gap-2",
    lg: "px-6 py-3 text-base gap-2",
  };

  return (
    <button
      type={type}
      className={`${baseStyles} ${variants[variant]} ${sizes[size]} ${className}`}
      onClick={onClick}
      disabled={disabled || isLoading}
    >
      {isLoading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : Icon ? (
        <Icon className={size === "sm" ? "w-4 h-4" : "w-5 h-5"} />
      ) : null}
      {children}
    </button>
  );
}
