import { Chessboard } from "cm-chessboard";

let board;

export function createBoard() {

    board = new Chessboard(
        document.getElementById("board"),
        {
            position: "start"
        }
    );

}

export { board };