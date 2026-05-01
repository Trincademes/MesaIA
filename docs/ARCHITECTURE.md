# Arquitetura

## Fluxo

1. O usuario informa perfil do restaurante, escolhe tom de resposta e cola avaliacoes ou importa CSV.
2. O frontend envia `POST /api/analyze` com `reviews` e `profile`.
3. O backend valida tamanho minimo e limite de corpo.
4. Se `AI_PROVIDER=groq` e `GROQ_API_KEY` existir, o backend chama a API da Groq.
5. Se `AI_PROVIDER=openai` e `OPENAI_API_KEY` existir, o backend chama a OpenAI Responses API.
6. Se nao existir chave configurada, o backend devolve dados demo para facilitar apresentacao.
7. O frontend renderiza cards, score, temas e respostas prontas.
8. O frontend compara a analise atual com a anterior salva no historico.
9. O navegador salva historico local das ultimas analises.

## Pastas

- `src/ai`: prompt, parser JSON e clientes de IA.
- `src/data`: dados demo usados no modo local.
- `src/services`: regras de aplicacao.
- `src/server`: HTTP, rotas e arquivos estaticos.
- `public`: interface do produto.
- `public/js`: modulos do frontend, historico, importacao CSV e renderizacao.
- `docs`: pensamento de produto e arquitetura.

## Decisao tecnica

O MVP usa Node nativo para evitar dependencia inicial e deixar o projeto facil de rodar. Quando o produto crescer, da para migrar o frontend para React ou Next sem mexer na logica central da IA.
