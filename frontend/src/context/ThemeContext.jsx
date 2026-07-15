import { createContext, useContext, useEffect, useState } from "react";
import { flushSync } from "react-dom";

export const ThemeContext = createContext({ isDark: true, toggleTheme: () => {} });

export const useTheme = () => useContext(ThemeContext);

// Directly mutate <html> class — called synchronously during transitions
const applyThemeClass = (isDark) => {
  if (isDark) {
    document.documentElement.classList.remove("light");
  } else {
    document.documentElement.classList.add("light");
  }
};

export function ThemeProvider({ children }) {
  const [isDark, setIsDark] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return true; // Default to dark
  });

  // Sync class + localStorage whenever state changes
  useEffect(() => {
    applyThemeClass(isDark);
    localStorage.setItem("theme", isDark ? "dark" : "light");
  }, [isDark]);

  const toggleTheme = (event) => {
    const nextIsDark = !isDark;

    // Fallback: no View Transitions API
    if (
      !document.startViewTransition ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      setIsDark(nextIsDark);
      return;
    }

    // Circular reveal origin from the click position
    const x = event?.clientX ?? window.innerWidth / 2;
    const y = event?.clientY ?? window.innerHeight / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      // flushSync forces React + useEffect to commit synchronously BEFORE
      // the View Transitions API takes its "new" DOM snapshot
      flushSync(() => setIsDark(nextIsDark));
    });

    // After both snapshots are ready, animate the new content expanding
    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 700,
          easing: "cubic-bezier(0.4, 0, 0.2, 1)",
          pseudoElement: "::view-transition-new(root)",
        }
      );
    });
  };

  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}
