const PRIVATE_PAREN =
  /\s*\((?:[^)]*\b(?:internship|semester|localhost|internal|employer)\b[^)]*)\)/gi;

const PRIVATE_SENTENCE =
  /\b(internship|semester|employer|internal project)\b/i;

export function publicTitle(name: string) {
  return name.replace(PRIVATE_PAREN, "").replace(/\s{2,}/g, " ").trim();
}

export function publicDescription(text: string) {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean || PRIVATE_SENTENCE.test(clean)) return "";
  return clean;
}

export function shortPublicDescription(text: string, max = 180) {
  const clean = publicDescription(text);
  if (!clean) return "";
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max);
  const last = cut.lastIndexOf(" ");
  const base = (last > 80 ? cut.slice(0, last) : cut).trim();
  return `${base}…`;
}
