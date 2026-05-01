# MesaAI

MesaAI e um painel de IA para pequenos restaurantes transformarem avaliacoes de clientes em decisoes praticas.

O projeto simula um mini SaaS de reputacao: o usuario cola avaliacoes do Google, iFood, Instagram, WhatsApp ou importa um CSV, e o app gera um diagnostico com sentimento geral, problemas recorrentes, elogios, plano de acao, respostas prontas e sugestao de campanha.

## Problema

Restaurantes recebem muitas avaliacoes, mas normalmente analisam tudo de forma manual. Isso dificulta perceber padroes como atraso na entrega, problemas de embalagem, pratos mais elogiados ou queda na qualidade do atendimento.

## Solucao

O MesaAI usa IA para transformar comentarios soltos em um painel objetivo para o dono ou gerente do restaurante tomar decisoes melhores.

## Funcionalidades

- Cadastro do contexto do restaurante: nome, tipo e regiao.
- Escolha do tom das respostas: acolhedor, formal, direto ou descontraido.
- Analise de avaliacoes com IA usando Groq ou OpenAI.
- Modo demo local quando nenhuma chave de IA estiver configurada.
- Importacao simples de avaliacoes por CSV.
- Dashboard com score de sentimento geral.
- Identificacao de temas recorrentes: comida, entrega, atendimento, preco e ambiente.
- Lista de elogios e reclamacoes mais frequentes.
- Plano de acao semanal com sugestoes praticas.
- Respostas prontas para avaliacoes negativas ou positivas.
- Sugestao de campanha de marketing baseada nos elogios dos clientes.
- Comparacao da analise atual com a analise anterior.
- Historico local das ultimas analises no navegador.
- Exportacao/impressao de relatorio.

## Tecnologias usadas

### Linguagens

- HTML5
- CSS3
- JavaScript ES Modules
- Node.js

### Backend

- Node.js nativo
- HTTP server nativo do Node
- Fetch API para chamadas externas
- Variaveis de ambiente via `.env`

### Inteligencia artificial

- Groq API, usando endpoint compativel com OpenAI
- OpenAI API como provedor opcional
- Prompt estruturado com resposta em JSON
- Fallback local com analise simples por palavras-chave

### Frontend

- HTML, CSS e JavaScript puro
- Sem framework frontend
- `localStorage` para historico local
- Layout responsivo com CSS Grid/Flexbox
- Importacao de CSV no navegador

## Como a IA funciona

1. O usuario informa o perfil do restaurante e cola/importa avaliacoes.
2. O frontend envia as avaliacoes para `POST /api/analyze`.
3. O backend monta um prompt especializado em reputacao de restaurantes.
4. A IA retorna um JSON com score, temas, elogios, reclamacoes, respostas e campanha.
5. O frontend renderiza o resultado no dashboard.
6. A analise e salva no historico local para comparacao futura.

## Estrutura do projeto

```text
.
|-- docs/
|   |-- ARCHITECTURE.md
|   |-- PORTFOLIO_PITCH.md
|   `-- PRODUCT_PLAN.md
|-- public/
|   |-- index.html
|   |-- styles.css
|   `-- js/
|       |-- api.js
|       |-- app.js
|       |-- csv.js
|       |-- demoData.js
|       |-- dom.js
|       |-- history.js
|       `-- render.js
|-- samples/
|   `-- reviews.csv
|-- src/
|   |-- ai/
|   |   |-- groqClient.js
|   |   |-- jsonParser.js
|   |   |-- openaiClient.js
|   |   `-- reviewPrompt.js
|   |-- data/
|   |   `-- demoAnalysis.js
|   |-- server/
|   |   |-- createApp.js
|   |   |-- http.js
|   |   |-- routes.js
|   |   `-- staticFiles.js
|   |-- services/
|   |   |-- localReviewAnalyzer.js
|   |   `-- reviewAnalysisService.js
|   `-- config.js
|-- .env.example
|-- package.json
`-- server.js
```

## Como rodar

Requisito:

- Node.js 20 ou superior

Execute:

```bash
node server.js
```

Depois abra:

```text
http://localhost:3000
```

## Configuracao da Groq

Crie um arquivo `.env` na raiz do projeto usando `.env.example` como base:

```env
AI_PROVIDER=groq
GROQ_API_KEY=sua_chave_groq
GROQ_MODEL=llama-3.3-70b-versatile
PORT=3000
```

Sem `.env` ou sem chave valida, o app roda no modo demo local.

## Configuracao opcional da OpenAI

```env
AI_PROVIDER=openai
OPENAI_API_KEY=sua_chave_openai
OPENAI_MODEL=gpt-5.4-mini
PORT=3000
```

## Como demonstrar

1. Rode `node server.js`.
2. Abra `http://localhost:3000`.
3. Clique em `Carregar exemplo` ou importe `samples/reviews.csv`.
4. Escolha o tom das respostas.
5. Clique em `Analisar`.
6. Mostre o score, temas recorrentes, plano da semana e campanha sugerida.
7. Rode outra analise para mostrar a comparacao com o historico.
8. Clique em `Exportar relatorio` para gerar uma versao imprimivel.

## Por que este projeto e bom para portfolio

- Resolve um problema real de um nicho especifico.
- Usa IA de forma aplicada, nao apenas como chatbot.
- Tem frontend, backend, prompt estruturado e integracao com API externa.
- Funciona com IA real e tambem em modo demo.
- Mostra preocupacao com produto, usabilidade e apresentacao.

## Roadmap

- Melhorar importacao CSV com escolha de coluna.
- Gerar PDF diretamente pelo navegador.
- Adicionar testes automatizados para rotas e parser.
- Criar autenticacao e banco de dados em uma versao SaaS.
- Comparar periodos maiores, como semana atual vs mes anterior.
