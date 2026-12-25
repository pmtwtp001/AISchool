export const PROMPT_DRAFT_KEY = "jordan-studio:prompt-draft";

export function readPromptDraft() {
  if (typeof window === "undefined") return "";
  try {
    return localStorage.getItem(PROMPT_DRAFT_KEY) ?? "";
  } catch {
    return "";
  }
}

export function writePromptDraft(text: string) {
  if (typeof window === "undefined") return;
  try {
    if (text.trim()) localStorage.setItem(PROMPT_DRAFT_KEY, text);
    else localStorage.removeItem(PROMPT_DRAFT_KEY);
  } catch {
    /* ignore */
  }
}