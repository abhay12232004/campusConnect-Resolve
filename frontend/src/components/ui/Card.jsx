import { cn } from "../../lib/utils";

export const Card = ({ className, children, ...props }) => (
  <div
    className={cn(
      "bg-inkLight/30 backdrop-blur-sm border border-white/8 rounded-2xl shadow-xl",
      "transition-all duration-300",
      className
    )}
    {...props}
  >
    {children}
  </div>
);
