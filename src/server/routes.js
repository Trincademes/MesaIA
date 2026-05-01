import { config } from "../config.js";
import { analyzeReviews } from "../services/reviewAnalysisService.js";
import { readJsonBody, sendJson } from "./http.js";
import { serveStatic } from "./staticFiles.js";

export async function routeRequest(request, response) {
  if (request.method === "POST" && request.url === "/api/analyze") {
    const body = await readJsonBody(request);
    const reviews = String(body.reviews || "").trim();
    const profile = {
      restaurantName: String(body.profile?.restaurantName || "").trim(),
      restaurantType: String(body.profile?.restaurantType || "").trim(),
      location: String(body.profile?.location || "").trim(),
      responseTone: String(body.profile?.responseTone || "").trim()
    };

    if (reviews.length < config.minReviewLength) {
      sendJson(response, 400, { error: "Cole avaliacoes suficientes para a analise." });
      return;
    }

    const analysis = await analyzeReviews(reviews, profile);
    sendJson(response, 200, analysis);
    return;
  }

  if (request.method === "GET") {
    await serveStatic(request, response);
    return;
  }

  response.writeHead(405);
  response.end("Method not allowed");
}
