import { createServer } from "node:http";
import { sendJson } from "./http.js";
import { routeRequest } from "./routes.js";

export function createApp() {
  return createServer(async (request, response) => {
    try {
      await routeRequest(request, response);
    } catch (error) {
      const status = error.message === "BODY_TOO_LARGE" ? 413 : 500;
      sendJson(response, status, {
        error: "Nao foi possivel concluir a analise.",
        details: error.message
      });
    }
  });
}
