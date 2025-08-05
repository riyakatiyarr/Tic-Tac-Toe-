let currentPlayer = "X";
let gameBoard = ["", "", "", "", "", "", "", "", ""];
let statusDisplay = document.getElementById("status");

document.querySelectorAll(".cell").forEach(cell => {
    cell.addEventListener("click", handleCellClick);
});

function handleCellClick(event) {
    const cell = event.target;
    const index = cell.getAttribute("data-index");

    if (gameBoard[index] === "") {
        gameBoard[index] = currentPlayer;
        cell.textContent = currentPlayer;
        cell.classList.add("taken");
        if (checkWinner()) {
            statusDisplay.textContent = `Player ${currentPlayer} wins!`;
            endGame();
        } else if (!gameBoard.includes("")) {
            statusDisplay.textContent = "It's a draw!";
        } else {
            currentPlayer = currentPlayer === "X" ? "O" : "X";
        }
    }
}

function checkWinner() {
    const winPatterns = [
        [0,1,2], [3,4,5], [6,7,8],
        [0,3,6], [1,4,7], [2,5,8],
        [0,4,8], [2,4,6]
    ];
    return winPatterns.some(pattern => {
        const [a, b, c] = pattern;
        return gameBoard[a] && gameBoard[a] === gameBoard[b] && gameBoard[a] === gameBoard[c];
    });
}

function endGame() {
    document.querySelectorAll(".cell").forEach(cell => cell.classList.add("taken"));
}

function restartGame() {
    gameBoard = ["", "", "", "", "", "", "", "", ""];
    document.querySelectorAll(".cell").forEach(cell => {
        cell.textContent = "";
        cell.classList.remove("taken");
    });
    currentPlayer = "X";
    statusDisplay.textContent = "";
}
