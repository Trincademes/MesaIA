import { config } from "../config.js";
import { parseJsonFromText } from "./jsonParser.js";
import { buildReviewAnalysisPrompt } from "./reviewPrompt.js";

function extractOutputText(apiResponse) {
  if (typeof apiResponse.output_text === "string") {
    return apiResponse.output_text;
  }

  return apiResponse.output
    ?.flatMap((item) => item.content || [])
    ?.map((content) => content.text || "")
    ?.join("\n")
    ?.trim();
}

export async function requestReviewAnalysis(reviews, profile) {
  const response = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.openaiApiKey}`
    },
    body: JSON.stringify({
      model: config.openaiModel,
      input: buildReviewAnalysisPrompt(reviews, profile)
    })
  });

  if (!response.ok) {
    const details = await response.text();
    throw new Error(`OPENAI_ERROR: ${details}`);
  }

  const data = await response.json();
  const text = extractOutputText(data);
  return parseJsonFromText(text);
}
