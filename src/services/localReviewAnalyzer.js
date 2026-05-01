const themeRules = [
  {
    name: "Comida",
    words: ["comida", "lanche", "pizza", "prato", "sabor", "molho", "batata", "hamburguer", "cardapio", "porcao"]
  },
  {
    name: "Entrega",
    words: ["entrega", "atrasou", "demorou", "morno", "frio", "motoboy", "embalagem", "vazando", "pedido"]
  },
  {
    name: "Atendimento",
    words: ["atendimento", "atendente", "responder", "whatsapp", "educacao", "simpatica", "equipe", "gerente"]
  },
  {
    name: "Preco",
    words: ["preco", "caro", "barato", "custo-beneficio", "valor", "promocao"]
  },
  {
    name: "Ambiente",
    words: ["ambiente", "salao", "mesa", "musica", "limpo", "confortavel", "fila"]
  }
];

const positiveWords = [
  "excelente",
  "otimo",
  "otima",
  "bom",
  "boa",
  "maravilhoso",
  "gostei",
  "recomendo",
  "agradavel",
  "crocante",
  "saboroso",
  "vale",
  "melhor"
];

const negativeWords = [
  "ruim",
  "pessimo",
  "pessima",
  "atrasou",
  "demorou",
  "frio",
  "morno",
  "vazando",
  "incompleto",
  "caro",
  "reclamei",
  "problema",
  "errado"
];

function countMatches(text, words) {
  return words.reduce((total, word) => total + (text.match(new RegExp(`\\b${word}\\b`, "gi")) || []).length, 0);
}

function splitReviews(reviews) {
  return reviews
    .split(/\r?\n+/)
    .map((review) => review.trim())
    .filter(Boolean);
}

function getThemeSentiment(reviewsText, theme) {
  const themeMentions = theme.words.filter((word) => reviewsText.includes(word)).length;
  const positive = countMatches(reviewsText, positiveWords);
  const negative = countMatches(reviewsText, negativeWords);

  if (negative > positive && themeMentions > 0) return "negativo";
  if (positive > negative && themeMentions > 0) return "positivo";
  return "misto";
}

export function analyzeReviewsLocally(reviews, profile = {}) {
  const normalized = reviews.toLowerCase();
  const reviewList = splitReviews(reviews);
  const positive = countMatches(normalized, positiveWords);
  const negative = countMatches(normalized, negativeWords);
  const rawScore = 55 + positive * 7 - negative * 8;
  const overallSentiment = Math.max(12, Math.min(94, rawScore));

  const themes = themeRules
    .map((theme) => {
      const mentions = theme.words.filter((word) => normalized.includes(word)).length;
      return {
        name: theme.name,
        sentiment: getThemeSentiment(normalized, theme),
        mentions,
        insight:
          mentions > 0
            ? `${theme.name} apareceu em ${mentions} sinal(is) das avaliacoes analisadas.`
            : `${theme.name} nao apareceu com forca neste lote.`
      };
    })
    .filter((theme) => theme.mentions > 0)
    .sort((a, b) => b.mentions - a.mentions);

  const complaints = [
    normalized.includes("atras") || normalized.includes("demor") ? "tempo de entrega" : "",
    normalized.includes("frio") || normalized.includes("morno") ? "temperatura do pedido" : "",
    normalized.includes("vazando") || normalized.includes("embalagem") ? "embalagem" : "",
    normalized.includes("caro") || normalized.includes("preco") ? "percepcao de preco" : ""
  ].filter(Boolean);

  const praisedItems = [
    normalized.includes("hamburguer") ? "hamburguer" : "",
    normalized.includes("pizza") ? "pizza" : "",
    normalized.includes("batata") ? "batata" : "",
    normalized.includes("molho") ? "molho" : "",
    normalized.includes("atendimento") && positive >= negative ? "atendimento" : ""
  ].filter(Boolean);

  const averageTone =
    overallSentiment >= 75 ? "positivo" : overallSentiment >= 50 ? "misto com pontos de atencao" : "negativo";

  return {
    restaurantType: profile.restaurantType || "Restaurante",
    overallSentiment,
    reviewCount: reviewList.length,
    averageTone,
    summary: `Analise local baseada em palavras-chave: ${positive} sinal(is) positivo(s) e ${negative} sinal(is) negativo(s). Configure a Groq para uma leitura mais profunda.`,
    themes: themes.length ? themes : [{ name: "Outro", sentiment: "misto", mentions: 1, insight: "Poucos padroes claros neste texto." }],
    praisedItems: praisedItems.length ? praisedItems : ["pontos positivos pouco especificos"],
    complaints: complaints.length ? complaints : ["sem reclamacao recorrente clara"],
    weeklyActions: [
      complaints.includes("tempo de entrega") ? "Revisar prazos prometidos e gargalos de entrega." : "Separar elogios mais frequentes para campanhas e combos.",
      complaints.includes("embalagem") ? "Testar embalagem antes dos horarios de maior movimento." : "Padronizar checagem final antes de concluir pedidos.",
      "Responder avaliacoes negativas com mensagem curta, educada e orientada a solucao."
    ],
    responseTemplates: [
      {
        scenario: "Cliente insatisfeito",
        reply:
          "Sentimos muito pela experiencia abaixo do esperado. Vamos revisar esse ponto com a equipe e agradecemos por avisar, porque seu feedback ajuda a melhorar nosso atendimento."
      },
      {
        scenario: "Elogio publico",
        reply:
          "Muito obrigado pelo carinho. Ficamos felizes em saber que voce gostou e esperamos te receber novamente em breve."
      }
    ],
    opportunities: [
      "Acompanhar semanalmente os temas mais citados.",
      "Transformar elogios recorrentes em destaque de cardapio.",
      "Criar rotina de resposta para avaliacoes recentes."
    ],
    marketingCampaign: {
      title: praisedItems[0] ? `Destaque da semana: ${praisedItems[0]}` : "Campanha de reputacao",
      idea: praisedItems[0]
        ? `Usar o item mais elogiado (${praisedItems[0]}) como chamada principal para atrair novos pedidos.`
        : "Usar os pontos positivos encontrados nas avaliacoes para uma campanha simples de prova social.",
      channel: "Instagram",
      copy: praisedItems[0]
        ? `O item mais comentado pelos clientes virou destaque da semana. Peca hoje e descubra por que ${praisedItems[0]} esta chamando tanta atencao.`
        : "Quem ja provou aprovou. Veja os favoritos dos nossos clientes e faca seu pedido hoje.",
      offer: praisedItems[0] ? `Combo com ${praisedItems[0]} por tempo limitado` : "Combo especial para novos clientes"
    }
  };
}
