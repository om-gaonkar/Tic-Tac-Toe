const blockInputs = document.querySelectorAll(".gameBlock");
const gameStatus = document.querySelector("#result");
const gameButton = document.getElementById("restart");

const winCondition = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

let XInput = [];
let OInput = [];
let options = ["", "", "", "", "", "", "", "", ""];

let currentPlayer = "X";
let isGameActive = false;

startGame();
function startGame() {
  isGameActive = true;
  gameStatus.textContent = "Game started current Player X";
  gameButton.textContent = "Restart";
  blockInputs.forEach((blockInput) =>
    blockInput.addEventListener("click", getBlockInput)
  );
  gameButton.addEventListener("click", restartGame);
}

function getBlockInput() {
  if (!isGameActive) return;
  const cellIndex = this.getAttribute("cellIndex");
  if (options[cellIndex] !== "") {
    return;
  }
  updateBlockInput(this, cellIndex);

  checkWinner();
}

//example: block = <div cellIndex="0" class="gameBlock">X</div>    index = 0
function updateBlockInput(block, index) {
  block.textContent = `${currentPlayer}`;
  //   options.splice(index, 1, `${currentPlayer}`);
  options[index] = currentPlayer;
  console.log(options);
}

function changePlayer() {
  currentPlayer = currentPlayer == "X" ? "O" : "X";
  gameStatus.textContent = `${currentPlayer} turn`;
}

function checkWinner() {
  let roundWon = false;
  for (let i = 0; i < winCondition.length; i++) {
    let condition = winCondition[i];
    const blockA = options[condition[0]];
    const blockB = options[condition[1]];
    const blockC = options[condition[2]];

    if (blockA == "" && blockB == "" && blockC == "") {
      continue;
    }
    if (blockA == blockB && blockB == blockC) {
      roundWon = true;
      console.log(`${currentPlayer} Won!!`);

      break;
    }
  }
  if (roundWon) {
    gameStatus.textContent = `${currentPlayer} Won!!`;
    isGameActive = false;
  } else if (!options.includes("")) {
    gameStatus.textContent = "Draw";
  } else {
    changePlayer();
  }
}

function restartGame() {
  currentPlayer = "X";
  options = ["", "", "", "", "", "", "", "", ""];
  gameStatus.textContent = "Current Player X";
  blockInputs.forEach((blockInput) => (blockInput.textContent = ""));
  isGameActive = true;
}
