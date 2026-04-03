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
    let suggestion = null;
    let prescription = null;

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
                'Encourage professional help when appropriate. ' +
                'If the user asks about a mental or physical health issue, provide a supportive suggestion and, if appropriate, a simple over-the-counter prescription (e.g., for headache, suggest paracetamol). ' +
                'Format your response as JSON with keys: response, suggestion, prescription. If not applicable, set suggestion and prescription to null.'
            },
            { role: 'user', content: message }
          ],
          max_tokens: 200,
          temperature: 0.7
        });

        // Try to parse JSON from the AI response
        let aiContent = response.choices[0].message.content.trim();
        try {
          const parsed = JSON.parse(aiContent);
          aiResponseText = parsed.response || aiResponseText;
          suggestion = parsed.suggestion || null;
          prescription = parsed.prescription || null;
        } catch (jsonErr) {
          // fallback: treat as plain text
          aiResponseText = aiContent;
        }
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
      messages: [userMessage, aiMessage],
      suggestion,
      prescription
    });

  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};
