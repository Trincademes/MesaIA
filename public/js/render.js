import { elements } from "./dom.js";

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function renderTags(container, items = []) {
  container.innerHTML = items.map((item) => `<span>${escapeHtml(item)}</span>`).join("");
}

export function renderHistory(history, onSelect) {
  if (!history.length) {
    elements.historyList.innerHTML = `<p class="muted-copy">Nenhuma analise salva ainda.</p>`;
    return;
  }

  elements.historyList.innerHTML = history
    .map(
      (item, index) => `
        <button class="history-item" type="button" data-index="${index}">
          <strong>${escapeHtml(item.restaurantName || "Restaurante sem nome")}</strong>
          <span>${escapeHtml(item.date)} - ${Number(item.score || 0)} pontos - ${escapeHtml(item.provider || "demo")}</span>
        </button>
      `
    )
    .join("");

  elements.historyList.querySelectorAll(".history-item").forEach((button) => {
    button.addEventListener("click", () => onSelect(history[Number(button.dataset.index)]));
  });
}

export function renderComparison(currentAnalysis, previousEntry) {
  if (!previousEntry?.analysis) {
    elements.comparisonPanel.innerHTML = `<p class="muted-copy">Rode duas analises para comparar evolucao de reputacao.</p>`;
    return;
  }

  const currentScore = Number(currentAnalysis.overallSentiment || 0);
  const previousScore = Number(previousEntry.analysis.overallSentiment || 0);
  const delta = currentScore - previousScore;
  const direction = delta > 0 ? "subiu" : delta < 0 ? "caiu" : "ficou estavel";
  const deltaClass = delta > 0 ? "positive" : delta < 0 ? "negative" : "neutral";

  elements.comparisonPanel.innerHTML = `
    <div class="delta-card ${deltaClass}">
      <strong>${delta > 0 ? "+" : ""}${delta} pontos</strong>
      <span>O sentimento ${direction} em relacao a analise anterior.</span>
    </div>
    <div class="comparison-row">
      <span>Anterior</span>
      <strong>${previousScore}</strong>
    </div>
    <div class="comparison-row">
      <span>Atual</span>
      <strong>${currentScore}</strong>
    </div>
  `;
}

export function renderCampaign(campaign = {}) {
  elements.campaignPanel.innerHTML = `
    <strong>${escapeHtml(campaign.title || "Campanha ainda nao gerada")}</strong>
    <p>${escapeHtml(campaign.idea || "A analise vai sugerir uma campanha depois de rodar.")}</p>
    <div class="campaign-meta">
      <span>${escapeHtml(campaign.channel || "Canal")}</span>
      <span>${escapeHtml(campaign.offer || "Oferta")}</span>
    </div>
    <blockquote>${escapeHtml(campaign.copy || "Texto pronto aparecera aqui.")}</blockquote>
  `;
}

export function renderAnalysis(data) {
  const score = Math.max(0, Math.min(100, Number(data.overallSentiment || 0)));
  elements.scoreRing.style.setProperty("--score", score);
  elements.scoreValue.textContent = Math.round(score);
  elements.averageTone.textContent = data.averageTone || "sem padrao claro";
  elements.summary.textContent = data.summary || "Analise concluida.";
  elements.reviewCount.textContent = `${data.reviewCount || 0} avaliacoes`;
  elements.modeLabel.textContent = data.isDemo ? "Demo local" : "IA conectada";

  const maxMentions = Math.max(...(data.themes || []).map((theme) => Number(theme.mentions) || 1), 1);
  elements.themesList.innerHTML = (data.themes || [])
    .map((theme) => {
      const width = Math.max(12, ((Number(theme.mentions) || 1) / maxMentions) * 100);
      return `
        <div class="theme-item" data-sentiment="${escapeHtml(theme.sentiment || "misto")}">
          <strong>${escapeHtml(theme.name)}</strong>
          <div>
            <div class="theme-bar" style="--width: ${width}%"><span></span></div>
            <small>${escapeHtml(theme.insight || "")}</small>
          </div>
          <strong>${Number(theme.mentions) || 0}x</strong>
        </div>
      `;
    })
    .join("");

  elements.actionsList.innerHTML = (data.weeklyActions || [])
    .map((action) => `<li>${escapeHtml(action)}</li>`)
    .join("");

  renderTags(elements.praisedList, data.praisedItems || []);
  renderTags(elements.complaintsList, data.complaints || []);

  elements.responsesList.innerHTML = (data.responseTemplates || [])
    .map(
      (response) => `
        <article class="response-card">
          <strong>${escapeHtml(response.scenario)}</strong>
          <p>${escapeHtml(response.reply)}</p>
        </article>
      `
    )
    .join("");

  renderCampaign(data.marketingCampaign);
}

export function updateCharCount() {
  elements.charCount.textContent = `${elements.textarea.value.length} caracteres`;
  elements.emptyState.hidden = elements.textarea.value.length > 0;
}

export function setLoading(isLoading) {
  elements.analyzeButton.disabled = isLoading;
  elements.analyzeButton.textContent = isLoading ? "Analisando" : "Analisar";
}
