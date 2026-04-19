const express = require('express');
const app = express();
const server = require('http').createServer(app);

const { Server } = require('socket.io');

const io = new Server(server, {
  cors: { origin: "*" }
});

let adminSocket = null;

app.get('/', (req, res) => {
  res.send("Server running");
});

io.on('connection', (socket) => {

  console.log("Connected:", socket.id);

  // Admin join
  socket.on("adminJoin", () => {
    adminSocket = socket.id;
    console.log("Admin connected");
  });

  // Activity receive
  socket.on("activity", (data) => {
    console.log("Activity:", data);

    if (adminSocket) {
      io.to(adminSocket).emit("activity", data);
    }
  });

  socket.on("disconnect", () => {
    if (socket.id === adminSocket) {
      adminSocket = null;
    }
  });

});

server.listen(process.env.PORT || 8080, () => {
  console.log("Server started");
});