import { FontSize } from "./types";

const STORAGE_KEY = "jordan-font-size";
const ATTR = "data-font-size";
const EVENT = "jordan-font-size";

export function applyFontSizeToDocument(fontSize: FontSize) {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  if (fontSize === "standard") {
    root.removeAttribute(ATTR);
  } else {
    root.setAttribute(ATTR, fontSize);
  }
}

export function readFontSizePreference(fallback: FontSize): FontSize {
  if (typeof window === "undefined") return fallback;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === "standard" || raw === "large" || raw === "xlarge") return raw;
  } catch {
    /* private mode */
  }
  return fallback;
}

export function writeFontSizePreference(fontSize: FontSize) {
  try {
    localStorage.setItem(STORAGE_KEY, fontSize);
  } catch {
    /* private mode */
  }
  applyFontSizeToDocument(fontSize);
  window.dispatchEvent(new CustomEvent<FontSize>(EVENT, { detail: fontSize }));
}

export function subscribeFontSizePreference(onChange: (fontSize: FontSize) => void) {
  const handler = (event: Event) => {
    const detail = (event as CustomEvent<FontSize>).detail;
    if (detail) onChange(detail);
  };
  window.addEventListener(EVENT, handler);
  return () => window.removeEventListener(EVENT, handler);
}