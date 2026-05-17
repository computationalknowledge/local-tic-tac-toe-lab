const cells = Array.from(document.querySelectorAll(".cell"));
const statusText = document.querySelector("#status");
const resetButton = document.querySelector("#reset");
const scoreX = document.querySelector("#score-x");
const scoreO = document.querySelector("#score-o");
const scoreDraw = document.querySelector("#score-draw");

const winningLines = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6]
];

let board = Array(9).fill("");
let currentPlayer = "X";
let gameOver = false;
let scores = {
  X: 0,
  O: 0,
  draw: 0
};

function getWinningLine() {
  return winningLines.find(([a, b, c]) => {
    return board[a] && board[a] === board[b] && board[a] === board[c];
  });
}

function updateScoreboard() {
  scoreX.textContent = scores.X;
  scoreO.textContent = scores.O;
  scoreDraw.textContent = scores.draw;
}

function setBoardEnabled(enabled) {
  cells.forEach((cell, index) => {
    cell.disabled = !enabled || Boolean(board[index]);
  });
}

function renderBoard() {
  cells.forEach((cell, index) => {
    const value = board[index];
    cell.textContent = value;
    cell.classList.toggle("x", value === "X");
    cell.classList.toggle("o", value === "O");
    cell.setAttribute("aria-label", value ? `Cell ${index + 1}: ${value}` : `Cell ${index + 1}: empty`);
  });
}

function finishGame(message, winnerLine) {
  gameOver = true;
  statusText.textContent = message;
  setBoardEnabled(false);

  if (winnerLine) {
    winnerLine.forEach((index) => cells[index].classList.add("win"));
  }
}

function handleMove(event) {
  const cell = event.currentTarget;
  const index = Number(cell.dataset.index);

  if (gameOver || board[index]) {
    return;
  }

  board[index] = currentPlayer;
  renderBoard();

  const winnerLine = getWinningLine();

  if (winnerLine) {
    scores[currentPlayer] += 1;
    updateScoreboard();
    finishGame(`Player ${currentPlayer} wins!`, winnerLine);
    return;
  }

  if (board.every(Boolean)) {
    scores.draw += 1;
    updateScoreboard();
    finishGame("It is a draw.");
    return;
  }

  currentPlayer = currentPlayer === "X" ? "O" : "X";
  statusText.textContent = `Player ${currentPlayer}'s turn.`;
  setBoardEnabled(true);
}

function resetGame() {
  board = Array(9).fill("");
  currentPlayer = "X";
  gameOver = false;
  statusText.textContent = "Player X starts.";
  cells.forEach((cell) => cell.classList.remove("win"));
  renderBoard();
  setBoardEnabled(true);
}

cells.forEach((cell) => cell.addEventListener("click", handleMove));
resetButton.addEventListener("click", resetGame);

resetGame();
