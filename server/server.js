const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const { Server } = require('socket.io');

dotenv.config();

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
    methods: ['GET', 'POST']
  }
});

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());


// Routes (ONLY VERIFIED & EXISTING)
app.use('/api/auth', require('./routes/auth'));
app.use('/api/moods', require('./routes/moods'));
app.use('/api/chat', require('./routes/chat'));
app.use('/api/video-call', require('./routes/videoCall'));
app.use('/api/subscription', require('./routes/subscription'));
app.use('/api/referral', require('./routes/referral'));

app.get('/', (req, res) => {
  res.send('Mental Health API is running...');
});

// Socket.io
io.on('connection', (socket) => {
  console.log('User connected:', socket.id);

  socket.on('call:initiate', (data) => {
    io.to(data.recipientSocketId).emit('call:incoming', data);
  });

  socket.on('call:answer', (data) => {
    io.to(data.initiatorSocketId).emit('call:answered', data);
  });

  socket.on('call:decline', (data) => {
    io.to(data.initiatorSocketId).emit('call:declined', data);
  });

  socket.on('call:end', (data) => {
    io.to(data.otherPartySocketId).emit('call:ended', data);
  });

  socket.on('webrtc:offer', (data) => {
    io.to(data.targetSocketId).emit('webrtc:offer', data);
  });

  socket.on('webrtc:answer', (data) => {
    io.to(data.targetSocketId).emit('webrtc:answer', data);
  });

  socket.on('webrtc:ice-candidate', (data) => {
    io.to(data.targetSocketId).emit('webrtc:ice-candidate', data);
  });

  socket.on('disconnect', () => {
    console.log('User disconnected:', socket.id);
  });
});

// MongoDB
mongoose
  .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/mental-health-db')
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => {
    console.error('MongoDB error:', err);
    process.exit(1);
  });

server.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

process.on('SIGINT', async () => {
  await mongoose.connection.close();
  server.close(() => process.exit(0));
});
