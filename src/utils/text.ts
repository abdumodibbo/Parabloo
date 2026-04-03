export function splitParagraphs(text: string): string[] {
  return text.split(/\n\n+/).filter(Boolean);
}

export function makePreview(text: string, maxLength = 145): string {
  const normalized = text.replace(/\s+/g, " ").trim();
  if (normalized.length <= maxLength) return normalized;
  return `${normalized.slice(0, maxLength)}...`;
}

export function runSmokeTests(): void {
  console.assert(splitParagraphs("one\n\ntwo").length === 2, "splitParagraphs should split on blank lines");
  console.assert(makePreview("short text", 20) === "short text", "makePreview should keep short text unchanged");
  console.assert(makePreview("abcdefghijklmnopqrstuvwxyz", 10).endsWith("..."), "makePreview should truncate long text");
}
