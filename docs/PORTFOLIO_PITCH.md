# Pitch para Portfolio

## Nome

MesaAI - Inteligencia de reputacao para restaurantes.

## Descricao curta

Dashboard com IA que transforma avaliacoes de clientes em diagnostico operacional para pequenos restaurantes.

## Problema

Restaurantes recebem muitas avaliacoes em canais diferentes, mas donos e gerentes raramente conseguem transformar esses comentarios em decisoes praticas.

## Solucao

O MesaAI analisa avaliacoes, identifica sentimento geral, temas recorrentes, elogios, reclamacoes e gera um plano de acao semanal com respostas prontas para clientes.

## Destaques tecnicos

- Backend Node sem dependencias externas.
- Suporte a Groq e OpenAI por variaveis de ambiente.
- Prompt estruturado com retorno JSON.
- Modo demo local para apresentacao sem custo.
- Frontend modular em JavaScript puro.
- Historico local via `localStorage`.
- Importacao CSV e exportacao por impressao.
- Comparacao entre analises.
- Sugestao de campanha comercial gerada pela IA.
- Configuracao de tom das respostas publicas.

## Como demonstrar

1. Abrir `http://localhost:3000`.
2. Clicar em `Carregar exemplo`.
3. Rodar `Analisar`.
4. Mostrar score, temas, plano da semana e respostas prontas.
5. Importar `samples/reviews.csv`.
6. Mostrar o historico local.
7. Clicar em `Exportar relatorio`.
