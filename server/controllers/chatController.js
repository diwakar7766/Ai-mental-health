const Chat = require('../models/Chat');
const OpenAI = require('openai');

const openai = process.env.OPENAI_API_KEY
  ? new OpenAI({ apiKey: process.env.OPENAI_API_KEY })
  : null;

exports.getChats = async (req, res) => {
  try {
    const chats = await Chat.find({ user: req.user.id }).sort({ createdAt: 1 });
    res.json(chats);
  } catch (err) {
    res.status(500).json({ message: 'Failed to load chats' });
  }
};

exports.sendMessage = async (req, res) => {
  const { message } = req.body;

  if (!message) {
    return res.status(400).json({ message: 'Message is required' });
  }

  try {
    const userMessage = await Chat.create({
      user: req.user.id,
      message,
      sender: 'user'
    });

    let aiResponseText = "I'm here to listen and support you.";

    if (openai) {
      try {
        const response = await openai.chat.completions.create({
          model: 'gpt-4o-mini',
          messages: [
            {
              role: 'system',
              content:
                'You are a supportive and empathetic mental health assistant. ' +
                'Do not provide medical diagnosis or emergency advice. ' +
                'Encourage professional help when appropriate.'
            },
            { role: 'user', content: message }
          ],
          max_tokens: 120,
          temperature: 0.7
        });

        aiResponseText = response.choices[0].message.content.trim();
      } catch (aiErr) {
        console.error('OpenAI error:', aiErr.message);
      }
    }

    const aiMessage = await Chat.create({
      user: req.user.id,
      message: aiResponseText,
      sender: 'ai'
    });

    res.json({
      success: true,
      messages: [userMessage, aiMessage]
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
