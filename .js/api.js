// js/api.js

const API_URL = 'http://localhost:3000';

// ─── BOARDS ──────────────────────────────────────────────────────────────────

export async function getBoards() {
  const response = await fetch(`${API_URL}/boards`);
  return await response.json();
}

export async function createBoard(boardData) {
  const response = await fetch(`${API_URL}/boards`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(boardData)
  });
  return await response.json();
}

export async function updateBoard(boardId, boardData) {
  const response = await fetch(`${API_URL}/boards/${boardId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(boardData)
  });
  return await response.json();
}

export async function deleteBoard(boardId) {
  await fetch(`${API_URL}/boards/${boardId}`, { method: 'DELETE' });
}

// ─── LISTS ───────────────────────────────────────────────────────────────────

export async function getLists(boardId) {
  const response = await fetch(`${API_URL}/boards/${boardId}/lists`);
  return await response.json();
}

export async function createList(boardId, listData) {
  const response = await fetch(`${API_URL}/boards/${boardId}/lists`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(listData)
  });
  return await response.json();
}

export async function updateList(listId, listData) {
  const response = await fetch(`${API_URL}/lists/${listId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(listData)
  });
  return await response.json();
}

export async function deleteList(listId) {
  await fetch(`${API_URL}/lists/${listId}`, { method: 'DELETE' });
}

// ─── CARDS ───────────────────────────────────────────────────────────────────

export async function createCard(listId, cardData) {
  const response = await fetch(`${API_URL}/lists/${listId}/cards`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cardData)
  });
  return await response.json();
}

export async function updateCard(cardId, cardData) {
  const response = await fetch(`${API_URL}/cards/${cardId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(cardData)
  });
  return await response.json();
}

export async function moveCard(cardId, moveData) {
  // moveData = { list_id, position }
  const response = await fetch(`${API_URL}/cards/${cardId}/move`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(moveData)
  });
  return await response.json();
}

export async function deleteCard(cardId) {
  await fetch(`${API_URL}/cards/${cardId}`, { method: 'DELETE' });
}

// ─── CHECKLIST ───────────────────────────────────────────────────────────────

export async function addChecklistItem(cardId, itemData) {
  const response = await fetch(`${API_URL}/cards/${cardId}/checklist`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(itemData)
  });
  return await response.json();
}

export async function toggleChecklistItem(itemId, done) {
  const response = await fetch(`${API_URL}/checklist/${itemId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ done })
  });
  return await response.json();
}

export async function deleteChecklistItem(itemId) {
  await fetch(`${API_URL}/checklist/${itemId}`, { method: 'DELETE' });
}

// ─── DASHBOARD ───────────────────────────────────────────────────────────────

export async function getDashboard() {
  // one call gets quick_tasks + upcoming + activities
  const response = await fetch(`${API_URL}/dashboard`);
  return await response.json();
}

export async function toggleQuickTask(taskId, done) {
  const response = await fetch(`${API_URL}/quick-tasks/${taskId}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ done })
  });
  return await response.json();
}