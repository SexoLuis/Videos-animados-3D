export const THEME_COOKIE = "ec-theme";
export type ThemePref = "system" | "light" | "dark";
export function parseTheme(v: unknown): ThemePref {
  return v === "light" || v === "dark" ? v : "system";
}
