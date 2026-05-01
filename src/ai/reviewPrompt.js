export function buildReviewAnalysisPrompt(reviews, profile = {}) {
  const restaurantName = profile.restaurantName || "Nao informado";
  const restaurantType = profile.restaurantType || "Nao informado";
  const location = profile.location || "Nao informado";
  const responseTone = profile.responseTone || "acolhedor";

  return `
Voce e uma IA de inteligencia comercial para pequenos restaurantes no Brasil.
Analise avaliacoes de clientes e responda somente com JSON valido, sem markdown.

Contexto do restaurante:
- Nome: ${restaurantName}
- Tipo: ${restaurantType}
- Regiao: ${location}
- Tom das respostas publicas: ${responseTone}

Schema obrigatorio:
{
  "restaurantType": "string",
  "overallSentiment": number de 0 a 100,
  "reviewCount": number,
  "averageTone": "string curta",
  "summary": "string com diagnostico",
  "themes": [
    { "name": "Comida|Entrega|Atendimento|Preco|Ambiente|Outro", "sentiment": "positivo|misto|negativo", "mentions": number, "insight": "string" }
  ],
  "praisedItems": ["string"],
  "complaints": ["string"],
  "weeklyActions": ["string"],
  "responseTemplates": [
    { "scenario": "string", "reply": "string educada em portugues do Brasil" }
  ],
  "opportunities": ["string"],
  "marketingCampaign": {
    "title": "string curta",
    "idea": "string",
    "channel": "Instagram|WhatsApp|iFood|Google|Outro",
    "copy": "string pronta para campanha",
    "offer": "string"
  }
}

Regras:
- Seja especifico, pratico e honesto.
- Nao invente dados fora das avaliacoes.
- Se as avaliacoes forem poucas, diga isso no summary.
- Foque em decisoes de operacao, cardapio, atendimento e reputacao.
- Gere responseTemplates no tom solicitado.
- A marketingCampaign deve transformar elogios recorrentes em uma acao comercial realista.

Avaliacoes:
${reviews}
`.trim();
}
