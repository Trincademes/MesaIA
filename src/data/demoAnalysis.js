export const demoAnalysis = {
  restaurantType: "Restaurante casual com delivery",
  overallSentiment: 72,
  reviewCount: 8,
  averageTone: "positivo com atritos operacionais",
  summary:
    "Os clientes gostam da comida e do custo-beneficio, mas reclamam de atrasos, embalagem e inconsistencias no atendimento em horarios de pico.",
  themes: [
    { name: "Comida", sentiment: "positivo", mentions: 6, insight: "Pratos principais aparecem como o maior ponto forte." },
    { name: "Entrega", sentiment: "negativo", mentions: 4, insight: "Atrasos e pedido chegando morno aparecem mais de uma vez." },
    { name: "Atendimento", sentiment: "misto", mentions: 3, insight: "Equipe e cordialidade agradam, mas falta retorno rapido em problemas." },
    { name: "Preco", sentiment: "positivo", mentions: 2, insight: "Clientes enxergam bom custo-beneficio." }
  ],
  praisedItems: ["hamburguer artesanal", "batata crocante", "molho da casa"],
  complaints: ["tempo de entrega alto", "embalagem vazando", "pedido morno"],
  weeklyActions: [
    "Criar uma checagem final de embalagem antes de sair para entrega.",
    "Avisar o cliente quando o prazo passar de 45 minutos.",
    "Priorizar preparo de itens mais pedidos nos horarios de pico."
  ],
  responseTemplates: [
    {
      scenario: "Entrega atrasada",
      reply:
        "Sentimos muito pela demora no seu pedido. Estamos ajustando nossa operacao nos horarios de maior movimento e seu feedback ajuda bastante. Queremos te receber melhor na proxima experiencia."
    },
    {
      scenario: "Comida chegou fria",
      reply:
        "Obrigado por avisar. Esse nao e o padrao que buscamos. Vamos revisar preparo, embalagem e rota de entrega para que o prato chegue na temperatura certa."
    }
  ],
  opportunities: [
    "Transformar os pratos mais elogiados em combos destacados.",
    "Usar respostas publicas para mostrar cuidado com clientes insatisfeitos.",
    "Medir atraso por dia da semana para encontrar gargalos."
  ]
};
