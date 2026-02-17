const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const http = require('http');
const socketIo = require('socket.io');

dotenv.config();

const app = express();
const server = http.createServer(app);
const io = socketIo(server, {
    cors: {
        origin: process.env.CLIENT_URL || 'http://localhost:5173',
        methods: ['GET', 'POST']
    }
});

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/auth', require('./routes/auth'));
app.use('/api/moods', require('./routes/moods'));
app.use('/api/chat', require('./routes/chat'));
app.use('/api/video-call', require('./routes/videoCall'));
app.use('/api/subscription', require('./routes/subscription'));
app.use('/api/provider', require('./routes/provider'));
app.use('/api/referral', require('./routes/referral'));

app.get('/', (req, res) => {
    res.send('Mental Health API is running...');
});

// Socket.io connection for real-time communication
io.on('connection', (socket) => {
    console.log('New user connected:', socket.id);

    // Call events
    socket.on('call:initiate', (data) => {
        console.log('Call initiated:', data);
        io.to(data.recipientSocketId).emit('call:incoming', {
            initiatorId: data.initiatorId,
            initiatorName: data.initiatorName,
            type: data.type,
            sessionId: data.sessionId
        });
    });

    socket.on('call:answer', (data) => {
        console.log('Call answered:', data);
        io.to(data.initiatorSocketId).emit('call:answered', {
            recipientId: data.recipientId,
            sessionId: data.sessionId
        });
    });

    socket.on('call:decline', (data) => {
        io.to(data.initiatorSocketId).emit('call:declined', {
            reason: data.reason
        });
    });

    socket.on('call:end', (data) => {
        io.to(data.otherPartySocketId).emit('call:ended', {
            duration: data.duration
        });
    });

    // WebRTC offer/answer
    socket.on('webrtc:offer', (data) => {
        io.to(data.targetSocketId).emit('webrtc:offer', {
            from: socket.id,
            offer: data.offer
        });
    });

    socket.on('webrtc:answer', (data) => {
        io.to(data.targetSocketId).emit('webrtc:answer', {
            from: socket.id,
            answer: data.answer
        });
    });

    socket.on('webrtc:ice-candidate', (data) => {
        io.to(data.targetSocketId).emit('webrtc:ice-candidate', {
            from: socket.id,
            candidate: data.candidate
        });
    });

    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
    });
});

// MongoDB Connection
mongoose
    .connect(process.env.MONGO_URI || 'mongodb://localhost:27017/mental-health-db')
    .then(() => console.log('MongoDB Connected'))
    .catch((err) => {
        console.error('MongoDB connection error:', err);
        process.exit(1);
    });

server.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});

process.on('SIGINT', async () => {
    await mongoose.connection.close();
    server.close(() => {
        console.log('Server closed');
        process.exit(0);
    });
});
