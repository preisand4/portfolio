// Revised version: the DOM replaces prompts and console messages.
const choices = ["rock", "paper", "scissors"];
let humanScore = 0;
let computerScore = 0;
let rounds = 0;
let gameOver = false;

function getComputerChoice() {
  return choices[Math.floor(Math.random() * choices.length)];
}

// Keeping the outcome function separate makes it easy to test.
function roundWinner(human, computer) {
  if (human === computer) return "draw";
  if (
    (human === "rock" && computer === "scissors") ||
    (human === "paper" && computer === "rock") ||
    (human === "scissors" && computer === "paper")
  ) return "human";
  return "computer";
}

const buttons = document.querySelectorAll("[data-choice]");
const result = document.querySelector("#result");
function updateScore() {
  document.querySelector("#human-score").textContent = humanScore;
  document.querySelector("#computer-score").textContent = computerScore;
  document.querySelector("#rounds").textContent = rounds + (rounds === 1 ? " round" : " rounds");
}
function playRound(human) {
  if (gameOver) return;
  const computer = getComputerChoice();
  const winner = roundWinner(human, computer);
  rounds++;
  if (winner === "human") {
    humanScore++;
    result.textContent = "You win this round!";
  } else if (winner === "computer") {
    computerScore++;
    result.textContent = "Computer wins this round.";
  } else {
    result.textContent = "Draw! Neither player gets a point.";
  }
  document.querySelector("#human-choice").textContent = human;
  document.querySelector("#computer-choice").textContent = computer;
  updateScore();
  if (humanScore === 5 || computerScore === 5) {
    gameOver = true;
    result.textContent = humanScore === 5 ? "You win the game! Reset to play again." : "Computer wins the game. Reset to play again.";
    buttons.forEach(button => button.disabled = true);
  }
}
function resetGame() {
  humanScore = 0;
  computerScore = 0;
  rounds = 0;
  gameOver = false;
  updateScore();
  document.querySelector("#human-choice").textContent = "—";
  document.querySelector("#computer-choice").textContent = "—";
  result.textContent = "Choose rock, paper or scissors to begin.";
  buttons.forEach(button => button.disabled = false);
}
buttons.forEach(button => {
  button.addEventListener("click", () => playRound(button.dataset.choice));
});
document.querySelector("#reset").addEventListener("click", resetGame);
