// app.js

import { loadBoards } from './dashboard.js';
import { initBoard } from './board.js';

document.addEventListener("DOMContentLoaded", () => {
  console.log("App started");

  // load dashboard
  if (document.body.classList.contains("dashboard-page")) {
    loadBoards();
  }

  // load board page
  if (document.body.classList.contains("board-page")) {
    initBoard();
  }
});