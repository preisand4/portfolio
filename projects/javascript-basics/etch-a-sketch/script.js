const board = document.querySelector("#board");
const mode = document.querySelector("#mode");
const method = document.querySelector("#method");
const colorInput = document.querySelector("#color");
const drawingButton = document.querySelector("#toggle-drawing");
const drawingStatus = document.querySelector("#drawing-status");
const dimensions = document.querySelector("#dimensions");
let size = 16;
let drawingEnabled = true;
let lastStrokeCell = null;

// Pause never changes the colors of existing cells.
function updateDrawingStatus() {
  drawingButton.textContent = drawingEnabled ? "Pause drawing" : "Resume drawing";
  drawingStatus.textContent = drawingEnabled ? "Drawing enabled." : "Drawing paused.";
  board.dataset.drawing = drawingEnabled ? "enabled" : "paused";
}
drawingButton.addEventListener("click", () => {
  drawingEnabled = !drawingEnabled;
  lastStrokeCell = null;
  updateDrawingStatus();
});
function chooseColor() {
  mode.value = "custom";
}
colorInput.addEventListener("input", chooseColor);
colorInput.addEventListener("change", chooseColor);
method.addEventListener("change", () => {
  lastStrokeCell = null;
});

function isValidSize(value) {
  return Number.isInteger(value) && value >= 1 && value <= 100;
}
// Flexbox makes equally sized rows and columns.
function createGrid(n) {
  size = n;
  lastStrokeCell = null;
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
  if (!drawingEnabled) return;
  if (mode.value === "custom") {
    cell.style.backgroundColor = colorInput.value;
    cell.dataset.shade = "0";
  } else if (mode.value === "eraser") {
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
    cell.style.backgroundColor = "#000";
    cell.dataset.shade = "10";
  }
}
// Event delegation works on every cell, even after resizing the grid.
board.addEventListener("pointerover", event => {
  if (event.pointerType === "mouse" && method.value === "hover" && event.target.classList.contains("cell")) {
    paint(event.target);
  }
});
board.addEventListener("pointerdown", event => {
  if (!drawingEnabled || event.button !== 0) return;
  if ((event.pointerType !== "mouse" || method.value === "press") && event.target.classList.contains("cell")) {
    lastStrokeCell = event.target;
    paint(lastStrokeCell);
  }
});
board.addEventListener("pointermove", event => {
  if (!drawingEnabled || !(event.buttons & 1)) return;
  if (event.pointerType === "mouse" && method.value !== "press") return;
  const cell = document.elementFromPoint(event.clientX, event.clientY);
  if (!cell || !board.contains(cell) || !cell.classList.contains("cell")) {
    lastStrokeCell = null;
    return;
  }
  if (cell !== lastStrokeCell) {
    lastStrokeCell = cell;
    paint(cell);
  }
});
board.addEventListener("pointerleave", () => lastStrokeCell = null);
document.addEventListener("pointerup", () => lastStrokeCell = null);
document.addEventListener("pointercancel", () => lastStrokeCell = null);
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
updateDrawingStatus();
