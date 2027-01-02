const board = document.querySelector("#board");
const mode = document.querySelector("#mode");
const dimensions = document.querySelector("#dimensions");
let size = 16;
let lastTouchCell = null;

function isValidSize(value) {
  return Number.isInteger(value) && value >= 1 && value <= 100;
}
// Flexbox makes equally sized rows and columns.
function createGrid(n) {
  size = n;
  board.style.setProperty("--size", n);
  const fragment = document.createDocumentFragment();
  for (let y = 0; y < n; y++) {
    const row = document.createElement("div");
    row.className = "board-row";
    for (let x = 0; x < n; x++) {
      const cell = document.createElement("div");
      cell.className = "cell";
      cell.dataset.shade = "0";
      row.appendChild(cell);
    }
    fragment.appendChild(row);
  }
  board.replaceChildren(fragment);
  dimensions.textContent = n + " × " + n;
}
function paint(cell) {
  if (mode.value === "eraser") {
    cell.style.backgroundColor = "#fff";
    cell.dataset.shade = "0";
  } else if (mode.value === "rainbow") {
    const rgb = Array.from({ length: 3 }, () => Math.floor(Math.random() * 256));
    cell.style.backgroundColor = "rgb(" + rgb.join(",") + ")";
    cell.dataset.shade = "0";
  } else if (mode.value === "shade") {
    const level = Math.min(10, Number(cell.dataset.shade) + 1);
    const color = Math.round(255 * (1 - level / 10));
    cell.dataset.shade = String(level);
    cell.style.backgroundColor = "rgb(" + [color,color,color].join(",") + ")";
  } else {
    cell.style.backgroundColor = "#172f49";
    cell.dataset.shade = "10";
  }
}
// An event on the parent handles all current and future squares.
board.addEventListener("pointerover", event => {
  if (event.pointerType === "mouse" && event.target.classList.contains("cell")) paint(event.target);
});
board.addEventListener("pointerdown", event => {
  if (event.pointerType !== "mouse" && event.target.classList.contains("cell")) {
    lastTouchCell = event.target;
    paint(lastTouchCell);
  }
});
board.addEventListener("pointermove", event => {
  if (event.pointerType !== "mouse" && event.buttons === 1) {
    const cell = document.elementFromPoint(event.clientX, event.clientY);
    if (cell && board.contains(cell) && cell.classList.contains("cell") && cell !== lastTouchCell) {
      lastTouchCell = cell;
      paint(cell);
    }
  }
});
board.addEventListener("pointerup", () => lastTouchCell = null);
board.addEventListener("pointercancel", () => lastTouchCell = null);
document.querySelector("#resize").addEventListener("click", () => {
  const answer = prompt("How many squares per side? Enter 1–100.", size);
  if (answer === null) return;
  const n = Number(answer);
  if (!isValidSize(n)) {
    alert("Please enter a whole number between 1 and 100.");
    return;
  }
  createGrid(n);
});
document.querySelector("#clear").addEventListener("click", () => createGrid(size));
createGrid(size);
