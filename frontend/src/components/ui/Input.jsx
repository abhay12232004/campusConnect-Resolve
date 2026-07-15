import { forwardRef, useState } from "react";
import { cn } from "../../lib/utils";

const Input = forwardRef(({ label, className, id, name, ...props }, ref) => {
  const [focused, setFocused] = useState(false);
  const hasValue = props.value && props.value.length > 0;

  return (
    <div className="relative">
      <input
        ref={ref}
        id={id || name}
        name={name}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        placeholder=" "
        className={cn(
          "peer w-full bg-inkLight/40 border rounded-xl px-4 pt-6 pb-2 text-parchment text-sm",
          "placeholder-transparent outline-none transition-all duration-200",
          "focus:border-brass focus:ring-1 focus:ring-brass/30",
          focused || hasValue ? "border-white/20" : "border-white/10",
          className
        )}
        {...props}
      />
      {label && (
        <label
          htmlFor={id || name}
          className={cn(
            "absolute left-4 text-slate transition-all duration-200 pointer-events-none",
            focused || hasValue
              ? "top-2 text-[10px] font-semibold uppercase tracking-wider text-brass"
              : "top-4 text-sm"
          )}
        >
          {label}
        </label>
      )}
    </div>
  );
});

Input.displayName = "Input";
export { Input };
