const express = require('express');
const http = require('http');
const { Server } = require('socket.io');

const app = express();
const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: '*',
  },
});

// Listen for connections
io.on('connection', (socket) => {
  console.log(`User connected: ${socket.id}`);

  // Listen for chat messages
  socket.on('chat message', (data) => {
    console.log('Received:', data);
    // Broadcast to ALL connected clients
    io.emit('chat message', data);
  });

  socket.on('disconnect', () => {
    console.log(`User left: ${socket.id}`);
  });
});

server.listen(3000, () => {
  console.log('Server running on port 3000');
});
