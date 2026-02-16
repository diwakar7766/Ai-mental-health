const Chat = require('../models/Chat');

// Get Chat History
exports.getChats = async (req, res) => {
    try {
        const chats = await Chat.find({ user: req.user.id }).sort({ createdAt: 1 });
        res.json(chats);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Send Message (Mock AI Response)
exports.sendMessage = async (req, res) => {
    const { message } = req.body;

    try {
        // Save User Message
        const userMessage = new Chat({
            user: req.user.id,
            message,
            sender: 'user'
        });
        await userMessage.save();

        // Mock AI Response Logic
        let aiResponseText = "I'm not sure how to respond to that properly yet, but I'm here to listen.";

        if (message.toLowerCase().includes('hello') || message.toLowerCase().includes('hi')) {
            aiResponseText = "Hello! I'm here to support you. How are you feeling today?";
        } else if (message.toLowerCase().includes('sad') || message.toLowerCase().includes('depressed')) {
            aiResponseText = "I'm sorry to hear that you're feeling down. Would you like to talk about what's making you feel this way?";
        } else if (message.toLowerCase().includes('happy') || message.toLowerCase().includes('good')) {
            aiResponseText = "That's wonderful to hear! I'm glad you're feeling good.";
        } else if (message.toLowerCase().includes('help')) {
            aiResponseText = "I'm here to help. You can tell me about your day, track your mood, or just chat.";
        }

        // Save AI Response
        const aiMessage = new Chat({
            user: req.user.id,
            message: aiResponseText,
            sender: 'ai'
        });
        await aiMessage.save();

        res.json([userMessage, aiMessage]);

    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
