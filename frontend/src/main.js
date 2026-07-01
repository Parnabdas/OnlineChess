import "./style.css";
import "chessboard-element";
import socket from "./socket";
import boardState from "./boardState";
import { boardStateToFen } from "./fen";

document.getElementById("app").innerHTML = `
<div class="container">

    <h1>Online Chess (Manual)</h1>

    <chess-board
        id="board"
        draggable-pieces
        position="start"
    ></chess-board>

    <p id="status">Waiting for player...</p>

    <button id="undo">Undo</button>

</div>
`;

const board = document.getElementById("board");

// =========================
// NEW : Refresh Board
// =========================
function refreshBoard() {

    const fen = boardStateToFen(boardState);

    board.setAttribute("position", fen);

}

// Show initial board
refreshBoard();

// -------------------------
// Socket Connected
// -------------------------
socket.on("connect", () => {

    console.log("Connected to server");
    console.log("Socket ID:", socket.id);

});

// -------------------------
// Receive Player Color
// -------------------------
socket.on("playerColor", (color) => {

    console.log("My Color:", color);

    document.getElementById("status").innerText =
        "You are " + color;

});

// -------------------------
// Game Started
// -------------------------
socket.on("gameStart", () => {

    console.log("Game Started");

    document.getElementById("status").innerText =
        "Game Started";

});

// =========================
// NEW : Receive Opponent Move
// =========================
socket.on("move", (move) => {

    console.log("Opponent Move");
    console.log(move);

    boardState[move.to] = move.movedPiece;
    boardState[move.from] = null;

    refreshBoard();

});

console.log("Current Board State");
console.log(boardState);

// -------------------------
// Move History
// -------------------------
const history = [];

// -------------------------
// Piece Dropped
// -------------------------
board.addEventListener("drop", (event) => {

    const from = event.detail.source;
    const to = event.detail.target;

    console.log("Move:", from, "→", to);

    const capturedPiece = boardState[to];

    history.push({

        from,
        to,
        movedPiece: boardState[from],
        capturedPiece

    });

    boardState[to] = boardState[from];
    boardState[from] = null;

    // =========================
    // NEW : Refresh Board
    // =========================
    refreshBoard();

    socket.emit("move", {

        from,
        to,
        movedPiece: boardState[to],
        capturedPiece

    });

});

// -------------------------
// Undo
// -------------------------
document.getElementById("undo").onclick = () => {

    if (history.length === 0) {

        alert("No moves to undo");
        return;

    }

    const last = history.pop();

    boardState[last.from] = last.movedPiece;
    boardState[last.to] = last.capturedPiece;

    // =========================
    // NEW : Refresh Board
    // =========================
    refreshBoard();

    console.log("Undo");
    console.log(boardState);

};