// Initial version: five rounds, browser prompts and console output.
function getComputerChoice() {
  const number = Math.floor(Math.random() * 3);
  if (number === 0) return "rock";
  if (number === 1) return "paper";
  return "scissors";
}
function getHumanChoice() {
  const choice = prompt("Rock, paper or scissors?");
  return choice === null ? null : choice.trim().toLowerCase();
}
function playGame() {
  let humanScore = 0;
  let computerScore = 0;
  function playRound(humanChoice, computerChoice) {
    if (humanChoice === computerChoice) {
      console.log("Draw: both chose " + humanChoice);
    } else if (
      (humanChoice === "rock" && computerChoice === "scissors") ||
      (humanChoice === "paper" && computerChoice === "rock") ||
      (humanChoice === "scissors" && computerChoice === "paper")
    ) {
      humanScore++;
      console.log("You win: " + humanChoice + " beats " + computerChoice);
    } else {
      computerScore++;
      console.log("Computer wins: " + computerChoice + " beats " + humanChoice);
    }
    console.log("Score: " + humanScore + " - " + computerScore);
  }
  for (let round = 1; round <= 5; round++) {
    const human = getHumanChoice();
    if (human === null) {
      console.log("Game cancelled.");
      return;
    }
    if (!["rock", "paper", "scissors"].includes(human)) {
      console.log("Please enter a valid choice.");
      round--;
      continue;
    }
    playRound(human, getComputerChoice());
  }
  if (humanScore > computerScore) console.log("You win the game!");
  else if (humanScore < computerScore) console.log("Computer wins the game!");
  else console.log("The game is a draw!");
}
console.log("Ready. Call playGame() to start.");
