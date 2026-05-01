export async function analyzeReviews(reviews, profile) {
  const response = await fetch("/api/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ reviews, profile })
  });

  const data = await response.json();
  if (!response.ok) {
    throw new Error(data.error || "Falha na analise");
  }

  return data;
}
