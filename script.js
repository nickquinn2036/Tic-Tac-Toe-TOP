// Though much I don't understand, there are only a few words I learned to say.

const Gameboard = (function () {
    let board = ["", "", "", "", "", "", "", "", ""];

    const getBoard = () => board;

    const placeMark = (index, marker) => {
    
    if (board[index] === "") {
        board[index] = marker;
        return true;
    }
        return false;
  };

    const reset = () => {
        board = ["", "", "", "", "", "", "", "", ""];
  };

    return { getBoard, placeMark, reset };
})();

const createPlayer = (name, marker) => {
    return { name, marker };
};
    

const GameController = (function () {
    const players = [
        createPlayer("Player 1", "X"),
        createPlayer("Player 2", "O"),
  ];

    let activePlayer = players[0];
    let gameOver = false;
    let lastWinner = null;
    let winStreak = 0;
    let vsComputer = false;

    const switchPlayerTurn = () => {
    activePlayer = activePlayer === players[0] ? players[1] : players[0];
  };

    const getActivePlayer = () => activePlayer;
    const isVsComputer = () => vsComputer;
    const isGameOver = () => gameOver;
    const shouldRickroll = () => winStreak >= 3;

    const checkWinner = () => {
    const board = Gameboard.getBoard();
    const winConditions = [[0, 1, 2], [3, 4, 5], [6, 7, 8], [1, 4, 7], [2, 5, 8], [2, 4, 6], [0, 3, 6], [0, 4, 8]
    ];

    for (let condition of winConditions) {
        const [a, b, c] = condition;
            if (board[a] !== "" && board[a] === board[b] && board[a] === board[c]) {
        return true;
      }
    }
    return false;
  };

    const playRound = (index) => {
        if (gameOver) return "Game Over!";

    const moveSuccess = Gameboard.placeMark(index, activePlayer.marker);
        if (!moveSuccess) return "Spot taken!";

    if (checkWinner()) {
        gameOver = true;
        if (lastWinner === activePlayer) {
        winStreak++;
      } else {
        lastWinner = activePlayer;
        winStreak = 1;
      }
        return `${activePlayer.name} wins!`;
    }

    if (!Gameboard.getBoard().includes("")) {
        gameOver = true;
        winStreak = 0;
        lastWinner = null;
    return "It's a tie!";
    }

    switchPlayerTurn();
    return `${activePlayer.name}'s turn.`;
  };

    const playComputerTurn = () => {
        if (gameOver) return "Game Over!";
        const board = Gameboard.getBoard();
        const emptySpots = [];

    board.forEach((spot, index) => {
        if (spot === "") emptySpots.push(index);
    });

    const wouldWin = (index, marker) => {
        board[index] = marker;
        const wins = checkWinner();
        board[index] ="";
        return wins;
    };

    for (let index of emptySpots){
        if(wouldWin(index, "O")) return playRound(index);
    }

    for(let index of emptySpots){
        if(wouldWin(index, "X")) return playRound(index);
    }

    if (emptySpots.includes(4)) return playRound(4);

    const randomIndex = emptySpots[Math.floor(Math.random() * emptySpots.length)];
    return playRound(randomIndex);
  };

  const setupGame = (cpuMode) => {
    vsComputer = cpuMode;
    players[1].name = cpuMode ? "Computer" : "Player 2";
    Gameboard.reset();
    activePlayer = players[0];
    gameOver = false;
    if (winStreak >= 3) winStreak = 0;
  };

  return {
    playRound,
    playComputerTurn,
    getActivePlayer,
    setupGame,
    shouldRickroll,
    isVsComputer,
    isGameOver
  };
})();

const DisplayController = (function () {
    const boardDiv = document.getElementById("board");
    const statusDiv = document.getElementById("status");
    const restartBtn = document.getElementById("restart");
    const vsCpuCheckbox = document.getElementById("vs-cpu");
    let cpuThinking = false;

    const rickrollGif = "https://media1.tenor.com/m/yheo1GGu3FwAAAAd/rick-roll-rick-ashley.gif"
    const rareGif = "https://media1.tenor.com/m/i1PdFwjx0bUAAAAd/meme-movie.gif";
    let activeGif = null;

    const render = () => {
        boardDiv.textContent = "";
    const board = Gameboard.getBoard();

    if (GameController.shouldRickroll()) {

        if(!activeGif){
            activeGif = Math.random() < 0.30 ? rareGif : rickrollGif;
        }

        boardDiv.classList.add("rickrolled");
        boardDiv.style.backgroundImage = `url('${activeGif}')`;
        boardDiv.style.backgroundSize = "cover";
        boardDiv.style.backgroundPosition = "center";
    } else {
        activeGif = null;
        boardDiv.classList.remove("rickrolled");
        boardDiv.style.backgroundImage = "none";
    }

    board.forEach((mark, index) => {
        const cell = document.createElement("div");
            cell.classList.add("cell");
            cell.textContent = mark;

        cell.addEventListener("click", () => {
        if (cpuThinking) return;

        const message = GameController.playRound(index);
        if (message !== "Spot taken!" && message !== "Game Over!") {
            statusDiv.textContent = message;
            render();

            if (GameController.isVsComputer() && !GameController.isGameOver()) {
                cpuThinking = true;
                setTimeout(() => {
                    const cpuMessage = GameController.playComputerTurn();
                    statusDiv.textContent = cpuMessage;
                cpuThinking = false;
                render();
            }, 400);
          }
        }
      });

        boardDiv.appendChild(cell);
    });
  };

    const startNewRound = () => {
        cpuThinking = false;
        GameController.setupGame(vsCpuCheckbox.checked);
        statusDiv.textContent = `${GameController.getActivePlayer().name}'s turn.`;
    render();
  };

    restartBtn.addEventListener("click", startNewRound);
    vsCpuCheckbox.addEventListener("change", startNewRound);

    render();
})();