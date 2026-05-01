import { analyzeReviews } from "./api.js";
import { parseCsvReviews } from "./csv.js";
import { elements } from "./dom.js";
import { initialAnalysis, sampleReviews } from "./demoData.js";
import { getHistory, saveHistoryEntry } from "./history.js";
import { renderAnalysis, renderComparison, renderHistory, setLoading, updateCharCount } from "./render.js";

let currentAnalysis = initialAnalysis;

function getProfile() {
  return {
    restaurantName: elements.restaurantName.value.trim(),
    restaurantType: elements.restaurantType.value.trim(),
    location: elements.location.value.trim(),
    responseTone: elements.responseTone.value.trim()
  };
}

function restoreHistoryEntry(entry) {
  currentAnalysis = entry.analysis;
  elements.restaurantName.value = entry.restaurantName || "";
  elements.restaurantType.value = entry.restaurantType || "";
  elements.location.value = entry.location || "";
  elements.responseTone.value = entry.responseTone || "acolhedor";
  elements.textarea.value = entry.reviews || "";
  renderAnalysis(currentAnalysis);
  renderComparison(currentAnalysis, getHistory()[1]);
  updateCharCount();
}

function refreshHistory() {
  renderHistory(getHistory(), restoreHistoryEntry);
}

elements.textarea.addEventListener("input", updateCharCount);

elements.loadSampleButton.addEventListener("click", () => {
  elements.restaurantName.value = "Mesa da Vila";
  elements.restaurantType.value = "Hamburgueria";
  elements.location.value = "Centro";
  elements.responseTone.value = "acolhedor";
  elements.textarea.value = sampleReviews;
  updateCharCount();
});

elements.importCsvButton.addEventListener("click", () => {
  elements.csvInput.click();
});

elements.csvInput.addEventListener("change", async () => {
  const file = elements.csvInput.files?.[0];
  if (!file) return;

  const csvText = await file.text();
  const reviews = parseCsvReviews(csvText);
  elements.textarea.value = reviews || csvText;
  updateCharCount();
  elements.csvInput.value = "";
});

elements.exportReportButton.addEventListener("click", () => {
  window.print();
});

elements.form.addEventListener("submit", async (event) => {
  event.preventDefault();
  setLoading(true);

  try {
    const profile = getProfile();
    const previousEntry = getHistory()[0];
    const analysis = await analyzeReviews(elements.textarea.value, profile);
    currentAnalysis = analysis;
    renderAnalysis(currentAnalysis);
    renderComparison(currentAnalysis, previousEntry);
    const history = saveHistoryEntry({
      ...profile,
      reviews: elements.textarea.value,
      analysis: currentAnalysis,
      score: currentAnalysis.overallSentiment,
      provider: currentAnalysis.provider || "demo",
      date: new Date().toLocaleString("pt-BR")
    });
    renderHistory(history, restoreHistoryEntry);
  } catch (error) {
    elements.summary.textContent = error.message;
  } finally {
    setLoading(false);
  }
});

renderAnalysis(currentAnalysis);
renderComparison(currentAnalysis, getHistory()[0]);
refreshHistory();
updateCharCount();
