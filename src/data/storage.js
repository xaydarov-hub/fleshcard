const STORAGE_KEY = "flashcards";

export function getCards(userId) {
  const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  return all[userId] || [];
}

export function addCard(userId, card) {
  const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  if (!all[userId]) all[userId] = [];
  all[userId].push(card); // <-- bu yerda card to‘liq object bo‘lishi kerak {korean, uzbek}
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function updateCard(userId, index, updatedCard) {
  const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  if (!all[userId]) return;
  all[userId][index] = updatedCard;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function deleteCard(userId, index) {
  const all = JSON.parse(localStorage.getItem(STORAGE_KEY) || "{}");
  if (!all[userId]) return;
  all[userId].splice(index, 1);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}
