// One game board is kept private inside an immediately invoked function.
const Gameboard = (() => {
  let board = Array(9).fill("");
  const getBoard = () => [...board];
  const reset = () => { board = Array(9).fill(""); };
  function place(index, mark) {
    if (!Number.isInteger(index) || index < 0 || index > 8 || board[index]) return false;
    board[index] = mark;
    return true;
  }
  return { getBoard, reset, place };
})();

// A factory returns a new player object for each participant.
function createPlayer(name, mark) {
  return { name, mark };
}

// The game controller owns turn order and the rules.
const GameController = (() => {
  const lines = [
    [0, 1, 2], [3, 4, 5], [6, 7, 8],
    [0, 3, 6], [1, 4, 7], [2, 5, 8],
    [0, 4, 8], [2, 4, 6]
  ];
  let players = [];
  let turn = 0;
  let result = null;
  let winningLine = [];

  function start(nameX, nameO) {
    players = [createPlayer(nameX, "X"), createPlayer(nameO, "O")];
    reset();
  }

  function reset() {
    Gameboard.reset();
    turn = 0;
    result = null;
    winningLine = [];
  }

  function play(index) {
    if (result !== null) return false;
    const player = players[turn];
    if (!Gameboard.place(index, player.mark)) return false;
    const board = Gameboard.getBoard();
    const line = lines.find(line => line.every(i => board[i] === player.mark));
    if (line) {
      result = player.name + " wins!";
      winningLine = line;
    } else if (board.every(cell => cell !== "")) {
      result = "It's a draw!";
    } else {
      turn = 1 - turn;
    }
    return true;
  }

  function getState() {
    return {
      board: Gameboard.getBoard(),
      result,
      winningLine: [...winningLine],
      message: result ?? players[turn].name + "'s turn (" + players[turn].mark + ")"
    };
  }
  return { start, reset, play, getState };
})();

// Rendering and event handling are separate from the game rules.
const DisplayController = (() => {
  const board = document.querySelector("#board");
  const status = document.querySelector("#status");
  const form = document.querySelector("#players");
  const cells = [];

  for (let index = 0; index < 9; index++) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "cell";
    button.dataset.index = index;
    button.addEventListener("click", () => {
      GameController.play(index);
      render();
    });
    board.append(button);
    cells.push(button);
  }

  function render() {
    const state = GameController.getState();
    status.textContent = state.message;
    cells.forEach((button, index) => {
      const mark = state.board[index];
      button.textContent = mark;
      button.className = "cell" + (mark ? " " + mark.toLowerCase() : "");
      if (state.winningLine.includes(index)) button.classList.add("winner");
      button.disabled = Boolean(mark) || state.result !== null;
      button.setAttribute("aria-label", "Row " + (Math.floor(index / 3) + 1)
        + ", column " + (index % 3 + 1) + ": " + (mark || "empty"));
    });
  }

  function start() {
    const x = document.querySelector("#player-x").value.trim() || "Player 1";
    const o = document.querySelector("#player-o").value.trim() || "Player 2";
    GameController.start(x, o);
    render();
  }

  form.addEventListener("submit", event => {
    event.preventDefault();
    start();
  });
  document.querySelector("#reset").addEventListener("click", () => {
    GameController.reset();
    render();
  });
  start();
  return { render };
})();
