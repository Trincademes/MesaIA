export function parseJsonFromText(text) {
  try {
    return JSON.parse(text);
  } catch {
    const match = text.match(/\{[\s\S]*\}/);
    if (!match) throw new Error("INVALID_AI_JSON");
    return JSON.parse(match[0]);
  }
}
