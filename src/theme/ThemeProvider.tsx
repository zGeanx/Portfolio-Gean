import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { flushSync } from "react-dom";
import { prefersReducedMotion } from "@/lib/utils";
import { themeColors, themeStorageKey, type Theme } from "./theme-config";

export type { Theme };

type Point = { x: number; y: number };

type ThemeContextValue = {
  theme: Theme;
  /** `origin` é o ponto de onde o novo tema se abre em círculo. */
  toggleTheme: (origin?: Point) => void;
};

const ThemeContext = createContext<ThemeContextValue | null>(null);

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.classList.add("theme-switching");
  root.classList.toggle("dark", theme === "dark");
  root.style.colorScheme = theme;
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", themeColors[theme]);
  requestAnimationFrame(() =>
    requestAnimationFrame(() => root.classList.remove("theme-switching")),
  );
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("light");

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("dark") ? "dark" : "light");

    const systemDark = window.matchMedia("(prefers-color-scheme: dark)");
    const followSystem = () => {
      if (window.localStorage.getItem(themeStorageKey)) return;
      const nextTheme: Theme = systemDark.matches ? "dark" : "light";
      applyTheme(nextTheme);
      setTheme(nextTheme);
    };

    systemDark.addEventListener("change", followSystem);
    return () => systemDark.removeEventListener("change", followSystem);
  }, []);

  const toggleTheme = (origin?: Point) => {
    const nextTheme: Theme = theme === "dark" ? "light" : "dark";
    window.localStorage.setItem(themeStorageKey, nextTheme);

    const update = () => {
      applyTheme(nextTheme);
      flushSync(() => setTheme(nextTheme));
    };

    if (!origin || !("startViewTransition" in document) || prefersReducedMotion()) {
      update();
      return;
    }

    const { x, y } = origin;
    const radius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );

    document
      .startViewTransition(update)
      .ready.then(() => {
        document.documentElement.animate(
          { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          {
            duration: 560,
            easing: "cubic-bezier(0.77, 0, 0.175, 1)",
            pseudoElement: "::view-transition-new(root)",
          },
        );
      })
      .catch(() => {
        // Transição pulada pelo navegador (aba oculta, clique repetido): o tema já foi aplicado.
      });
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within ThemeProvider");
  return context;
}
