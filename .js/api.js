// api.js

const API_URL = "http://localhost:3000";

export async function getBoards() {
  const response = await fetch(`${API_URL}/boards`);
  return await response.json();
}

export async function createBoard(boardData) {
  const response = await fetch(`${API_URL}/boards`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(boardData)
  });

  return await response.json();
}

export async function getTasks(boardId) {
  const response = await fetch(`${API_URL}/boards/${boardId}/tasks`);
  return await response.json();
}

export async function createTask(boardId, taskData) {
  const response = await fetch(`${API_URL}/boards/${boardId}/tasks`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(taskData)
  });

  return await response.json();
}