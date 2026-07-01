const express = require("express");
const path = require("path");
const http = require("http");
const { Server } = require("socket.io");

const app = express();

app.use(express.static(path.join(__dirname, "../frontend")));

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*"
    }
});

let players = [];

io.on("connection", (socket) => {

    console.log("=================================");
    console.log("Player Connected :", socket.id);

    // Maximum 2 Players
    if (players.length >= 2) {

        socket.emit("roomFull");

        console.log("Room Full");

        socket.disconnect();

        return;

    }

    // Add Player
    players.push(socket.id);

    console.log("Players Connected :", players.length);

    // Send player count to everyone
    io.emit("playerCount", players.length);

    // Assign Color
    const color = players.length === 1 ? "white" : "black";

    socket.emit("playerColor", color);

    console.log(color.toUpperCase(), "joined");

    // Start Game
    if (players.length === 2) {

        console.log("Game Started");

        io.emit("gameStart");

    }

    // Receive Move
    socket.on("move", (move) => {

        console.log("Move :", move);

        socket.broadcast.emit("move", move);

    });

    // Restart
    socket.on("restart", () => {

        console.log("Game Restart");

        io.emit("restart");

    });

    // Disconnect
    socket.on("disconnect", () => {

        console.log("Player Left :", socket.id);

        players = players.filter(id => id !== socket.id);

        console.log("Players Connected :", players.length);

        // Update all clients
        io.emit("playerCount", players.length);

        io.emit("playerLeft");

    });

});

server.listen(3000, () => {

    console.log("=================================");
    console.log(" Online Chess Server Started");
    console.log(" Port : 3000");
    console.log("=================================");

});