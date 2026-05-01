export function parseCsvReviews(csvText) {
  return csvText
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => line.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/).map((cell) => cell.replace(/^"|"$/g, "").trim()))
    .map((cells) => cells.find((cell) => cell.length > 20) || cells.join(" "))
    .filter((review) => review.length > 20)
    .join("\n");
}
