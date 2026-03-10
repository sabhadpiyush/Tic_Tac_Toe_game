let boxes = document.querySelectorAll(".box");
let resetBtn = document.querySelector("#reset-btn");
let msg = document.querySelector("#msg");
let msgcontainer = document.querySelector(".msg-container");
let newgamebtn = document.querySelector("#new-game");

let turnO = true;

const winpatterns = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

// Click event for each box
boxes.forEach((box) => {
  box.addEventListener("click", () => {
    if (turnO) {
      box.innerHTML = "O";
      box.classList.add("o");
      turnO = false;
    } else {
      box.innerHTML = "X";
      box.classList.add("x");
      turnO = true;
    }
    box.disabled = true;
    checkwinner();
  });
});

// Reset Game
const resetGame = () => {
  turnO = true;
  enableBoxes();
  msgcontainer.classList.add("hide");
};

// Enable all boxes
const enableBoxes = () => {
  boxes.forEach((box) => {
    box.disabled = false;
    box.innerText = "";
    box.classList.remove("o", "x");
  });
};

// Disable all boxes
const disableBoxes = () => {
  boxes.forEach((box) => {
    box.disabled = true;
  });
};

// Show winner or draw
const showWinner = (winner) => {
  msg.innerHTML = winner === "Draw" ? "It's a Draw!" : `Winner: ${winner}`;
  msgcontainer.classList.remove("hide");
  disableBoxes();
};

// Check winner or draw
const checkwinner = () => {
  let winnerFound = false;

  for (let pattern of winpatterns) {
    let pos1val = boxes[pattern[0]].innerHTML;
    let pos2val = boxes[pattern[1]].innerHTML;
    let pos3val = boxes[pattern[2]].innerHTML;

    if (pos1val !== "" && pos2val !== "" && pos3val !== "") {
      if (pos1val === pos2val && pos2val === pos3val) {
        winnerFound = true;
        showWinner(pos1val);
        return;
      }
    }
  }

  // Check draw
  let isDraw = [...boxes].every((box) => box.innerHTML !== "");
  if (!winnerFound && isDraw) {
    showWinner("Draw");
  }
};

// Event listeners
newgamebtn.addEventListener("click", resetGame);
resetBtn.addEventListener("click", resetGame);
