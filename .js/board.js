// dashboard.js

import { getBoards } from './api.js';

export async function loadBoards() {
  const boards = await getBoards();

  const container = document.getElementById("boards-container");

  if (!container) return;

  container.innerHTML = "";

  boards.forEach(board => {
    const card = document.createElement("div");

    card.className = "board-card";

    card.innerHTML = `
      <h3>${board.name}</h3>
      <p>${board.description || "No description"}</p>
    `;

    card.addEventListener("click", () => {
      window.location.href = `board.html?id=${board.id}`;
    });

    container.appendChild(card);
  });
}