const storageKey = "mesaai.history.v1";

export function getHistory() {
  try {
    return JSON.parse(localStorage.getItem(storageKey) || "[]");
  } catch {
    return [];
  }
}

export function saveHistoryEntry(entry) {
  const history = getHistory();
  const nextHistory = [entry, ...history].slice(0, 6);
  localStorage.setItem(storageKey, JSON.stringify(nextHistory));
  return nextHistory;
}
