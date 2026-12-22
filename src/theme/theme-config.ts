export type Theme = "dark" | "light";

export const themeStorageKey = "portfolio-theme";

/** Mesma cor de `--abyss`, que pinta o cabeçalho em cada tema (styles.css). */
export const themeColors: Record<Theme, string> = {
  dark: "#191715",
  light: "#151312",
};
