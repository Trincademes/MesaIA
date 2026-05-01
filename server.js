import { createApp } from "./src/server/createApp.js";
import { config } from "./src/config.js";

const server = createApp();

server.listen(config.port, () => {
  console.log(`MesaAI rodando em http://localhost:${config.port}`);
});
