export const CHECK_MAX_LENGTH = 120;
export const MAX_TEMPLATE_ITEMS = 20;
export const MAX_TRADE_CHECKS = 30;

/** Makes the same Persian label typed on different keyboards compare equal. */
export function normalizeText(s: string): string {
  return s.replace(/ي/g, "ی").replace(/ك/g, "ک").replace(/\s+/g, " ").trim();
}

export const sameText = (a: string, b: string) =>
  a.toLowerCase() === b.toLowerCase();
