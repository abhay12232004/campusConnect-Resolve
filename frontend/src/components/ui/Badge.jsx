import { cn } from "../../lib/utils";

const variants = {
  default: "bg-white/10 text-slate border border-white/10",
  success: "bg-success/15 text-success border border-success/25",
  warning: "bg-brass/15 text-brass border border-brass/25",
  danger: "bg-danger/15 text-danger border border-danger/25",
  info: "bg-blue-500/15 text-blue-400 border border-blue-500/25",
};

export const Badge = ({ variant = "default", className, children, ...props }) => (
  <span
    className={cn(
      "inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold",
      variants[variant],
      className
    )}
    {...props}
  >
    {children}
  </span>
);
