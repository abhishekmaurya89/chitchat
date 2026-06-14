const http = require('http');
const express = require('express');
const cors = require('cors');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);

app.use(cors());

const io = new Server(server, {
    cors: {
        origin: "http://localhost:5173",
        methods: ["GET", "POST"]
    }
});

io.on("connection", (socket) => {
    console.log(`Connected: ${socket.id}`);

    socket.on("join_chat", ({ username }) => {
        socket.username = username;

        io.emit("user_joined", {
            message: `${username} joined the chat`
        });
    });

    socket.on("send_message", ({ name, message }) => {
        io.emit("receive_message", {
            name, 
            message
        }); 
    });

    socket.on("disconnect", () => {
        if (socket.username) {
            io.emit("user_left", {
                message: `${socket.username} left the chat`
            });
        }

        console.log(`${socket.id} disconnected`);
    });
});

server.listen(3000, () => {
    console.log("Server started on port 3000");
});