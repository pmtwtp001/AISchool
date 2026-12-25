"use client";

import { useEffect } from "react";
import { FontSize } from "@/lib/types";

const ATTR = "data-font-size";

export function FontSizeDocument({ fontSize }: { fontSize: FontSize }) {
  useEffect(() => {
    const root = document.documentElement;
    if (fontSize === "standard") {
      root.removeAttribute(ATTR);
    } else {
      root.setAttribute(ATTR, fontSize);
    }
    return () => {
      root.removeAttribute(ATTR);
    };
  }, [fontSize]);

  return null;
}