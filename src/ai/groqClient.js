import { config } from "../config.js";
import { parseJsonFromText } from "./jsonParser.js";
import { buildReviewAnalysisPrompt } from "./reviewPrompt.js";

export async function requestGroqReviewAnalysis(reviews, profile) {
  const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.groqApiKey}`
    },
    body: JSON.stringify({
      model: config.groqModel,
      messages: [
        {
          role: "user",
          content: buildReviewAnalysisPrompt(reviews, profile)
        }
      ],
      temperature: 0.2,
      response_format: { type: "json_object" }
    })
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`GROQ_ERROR: ${details}`);
  }

  const data = await response.json();
  const text = data.choices?.[0]?.message?.content || "";
  return parseJsonFromText(text);
}
