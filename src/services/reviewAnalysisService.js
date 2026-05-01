import { config } from "../config.js";
import { requestGroqReviewAnalysis } from "../ai/groqClient.js";
import { requestReviewAnalysis } from "../ai/openaiClient.js";
import { analyzeReviewsLocally } from "./localReviewAnalyzer.js";

export async function analyzeReviews(reviews, profile = {}) {
  if (config.aiProvider === "groq" && config.groqApiKey) {
    const analysis = await requestGroqReviewAnalysis(reviews, profile);
    return { ...analysis, isDemo: false, provider: "groq" };
  }

  if (config.aiProvider === "openai" && config.openaiApiKey) {
    const analysis = await requestReviewAnalysis(reviews, profile);
    return { ...analysis, isDemo: false, provider: "openai" };
  }

  if (config.aiProvider !== "demo") {
    console.warn(`Provider "${config.aiProvider}" sem chave configurada. Usando demo local.`);
  }

  return { ...analyzeReviewsLocally(reviews, profile), isDemo: true, provider: "demo" };
}
