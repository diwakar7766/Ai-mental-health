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


// OpenAI integration
const { Configuration, OpenAIApi } = require('openai');
const OPENAI_API_KEY = process.env.OPENAI_API_KEY;
let openai;
if (OPENAI_API_KEY) {
    const configuration = new Configuration({ apiKey: OPENAI_API_KEY });
    openai = new OpenAIApi(configuration);
}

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

        let aiResponseText = "I'm here to listen and support you.";
        if (openai) {
            try {
                const completion = await openai.createChatCompletion({
                    model: 'gpt-3.5-turbo',
                    messages: [
                        { role: 'system', content: 'You are a supportive, empathetic mental health assistant. Respond with kindness and encouragement.' },
                        { role: 'user', content: message }
                    ],
                    max_tokens: 100
                });
                aiResponseText = completion.data.choices[0].message.content.trim();
            } catch (err) {
                console.error('OpenAI error:', err.message);
                aiResponseText = "I'm here to listen and support you.";
            }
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
