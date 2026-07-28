import type { CSSProperties } from "react";

// Identidad de MercadoFácil: fresco, de mercado (verde) con acento naranja.
export const theme = {
  ink: "#12281F",
  bg: "#F5F8F3",
  surface: "#FFFFFF",
  primary: "#0E9F6E",
  primaryDark: "#0B7C56",
  primaryLight: "#DCF3E8",
  accent: "#FF7A00",
  accentLight: "#FFE9D3",
  muted: "#647569",
  border: "#E4EBE3",
  best: "#0E9F6E",
} as const;

const family = "var(--font-poppins), sans-serif";
export const fontDisplay: CSSProperties = { fontFamily: family, fontWeight: 700 };
export const fontBody: CSSProperties = { fontFamily: family, fontWeight: 400 };
export const fontMono: CSSProperties = {
  fontFamily: family,
  fontWeight: 700,
  fontVariantNumeric: "tabular-nums",
};
