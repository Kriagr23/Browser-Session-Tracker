const express = require('express');
const http = require('http');
const { Server } = require('socket.io');
const cors = require('cors');
const connectDB = require('./config/db');
const sessionRoutes = require('./routes/sessionRoutes');

const app = express();
const server = http.createServer(app);
const io = new Server(server, { cors: { origin: "*" } });

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static('public'));  // Serve frontend
app.set('io', io);
app.use('/', sessionRoutes);

// WebSocket
io.on('connection', (socket) => {
    console.log('A user connected:', socket.id);
    socket.on('disconnect', () => console.log('A user disconnected'));
});

// Start DB + server
const PORT = 3000;
connectDB().then(() => {
    server.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
}).catch(err => {
    console.error("Failed to connect to MongoDB", err);
    process.exit(1);
});
