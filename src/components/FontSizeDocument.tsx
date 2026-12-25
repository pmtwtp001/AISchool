"use client";

import { useEffect } from "react";
import {
  applyFontSizeToDocument,
  readFontSizePreference,
  subscribeFontSizePreference,
} from "@/lib/fontSizePreference";
import { FontSize } from "@/lib/types";

export function FontSizeDocument({ fontSize }: { fontSize: FontSize }) {
  useEffect(() => {
    applyFontSizeToDocument(readFontSizePreference(fontSize));
    return subscribeFontSizePreference(applyFontSizeToDocument);
  }, [fontSize]);

  return null;
}