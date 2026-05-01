export const sampleReviews = `A comida estava excelente, o hamburguer artesanal e muito bom e a batata veio crocante.
O pedido atrasou quase uma hora e chegou morno, mas o sabor era bom.
Atendimento simpatico no salao, so achei o preco um pouco alto para a porcao.
O molho da casa e maravilhoso. Voltaria pelo lanche, mas a embalagem veio vazando.
Entrega demorou demais no sabado. Tentei chamar no WhatsApp e demoraram para responder.
Ambiente agradavel e prato bem servido. O custo-beneficio valeu a pena.
Meu pedido veio incompleto, mas resolveram com educacao depois que reclamei.
Melhor hamburguer da regiao, so precisam melhorar a logistica da entrega.`;

export const initialAnalysis = {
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
  ]
};
