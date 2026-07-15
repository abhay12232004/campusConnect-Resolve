import { forwardRef } from "react";
import { cn } from "../../lib/utils";
import { motion } from "framer-motion";
import { Loader2 } from "lucide-react";

const variants = {
  primary: "bg-brass text-ink hover:bg-brassLight shadow-[0_0_15px_rgba(212,164,58,0.3)] hover:shadow-[0_0_25px_rgba(212,164,58,0.5)] border border-transparent",
  secondary: "bg-inkLight/80 text-parchment hover:bg-inkLight border border-white/10 hover:border-white/20",
  outline: "bg-transparent text-parchment border border-white/20 hover:border-brass hover:text-brass",
  ghost: "bg-transparent text-slate hover:text-parchment hover:bg-white/5",
  danger: "bg-danger/10 text-danger hover:bg-danger/20 border border-danger/20",
};

const sizes = {
  sm: "h-9 px-4 text-xs",
  md: "h-11 px-6 text-sm",
  lg: "h-14 px-8 text-base",
  icon: "h-11 w-11 flex items-center justify-center p-0",
};

const Button = forwardRef(({ className, variant = "primary", size = "md", isLoading = false, children, ...props }, ref) => {
  return (
    <motion.button
      ref={ref}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "inline-flex items-center justify-center rounded-xl font-medium transition-all duration-200 disabled:opacity-50 disabled:pointer-events-none",
        variants[variant],
        sizes[size],
        className
      )}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
      {children}
    </motion.button>
  );
});

Button.displayName = "Button";
export { Button };
