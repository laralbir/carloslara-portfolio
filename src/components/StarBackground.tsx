import React from "react";
import { useTheme } from "@/context/ThemeContext";

const CELESTIAL_DOTS = [
  { top: "8%", left: "14%", size: "w-1 h-1", opacity: "opacity-35" },
  { top: "14%", left: "78%", size: "w-1.5 h-1.5", opacity: "opacity-25" },
  { top: "24%", left: "42%", size: "w-1 h-1", opacity: "opacity-30" },
  { top: "31%", left: "89%", size: "w-1 h-1", opacity: "opacity-40" },
  { top: "46%", left: "9%", size: "w-1.5 h-1.5", opacity: "opacity-25" },
  { top: "54%", left: "66%", size: "w-1 h-1", opacity: "opacity-30" },
  { top: "68%", left: "26%", size: "w-1 h-1", opacity: "opacity-35" },
  { top: "75%", left: "84%", size: "w-1.5 h-1.5", opacity: "opacity-25" },
  { top: "86%", left: "51%", size: "w-1 h-1", opacity: "opacity-30" },
  { top: "19%", left: "93%", size: "w-0.5 h-0.5", opacity: "opacity-40" },
  { top: "62%", left: "4%", size: "w-0.5 h-0.5", opacity: "opacity-35" },
  { top: "91%", left: "18%", size: "w-1 h-1", opacity: "opacity-30" },
] as const;

/**
 * Silky Atmospheric Aurora & Celestial Canvas
 * Purely decorative radial aurora halos and subtle dark-mode celestial star dots.
 */
export const StarBackground: React.FC = () => {
  const { a11yContrast } = useTheme();

  if (a11yContrast) {
    return null;
  }

  return (
    <div
      className="fixed inset-0 overflow-hidden pointer-events-none z-0 max-w-full [contain:strict]"
      aria-hidden="true"
      data-testid="star-background"
    >
      {/* Silky, airy atmospheric radial aurora halos */}
      <div className="absolute -top-24 left-[10%] w-[540px] h-[540px] bg-teal-300/18 dark:bg-primary/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-[36%] right-[8%] w-[480px] h-[480px] bg-cyan-300/16 dark:bg-cyan-500/8 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-[-8%] left-[30%] w-[460px] h-[460px] bg-sky-300/12 dark:bg-indigo-500/8 rounded-full blur-3xl pointer-events-none" />

      {/* Subtle static low-opacity celestial star dots (dark mode only) */}
      <div className="hidden dark:block absolute inset-0 pointer-events-none">
        {CELESTIAL_DOTS.map((dot, idx) => (
          <span
            key={idx}
            className={`absolute rounded-full bg-cyan-100 ${dot.size} ${dot.opacity}`}
            style={{ top: dot.top, left: dot.left }}
          />
        ))}
      </div>
    </div>
  );
};

export default StarBackground;
