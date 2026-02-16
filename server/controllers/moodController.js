const Mood = require('../models/Mood');

// Add Mood Entry
exports.addMood = async (req, res) => {
    const { mood, note } = req.body;

    try {
        const newMood = new Mood({
            user: req.user.id,
            mood,
            note
        });

        const savedMood = await newMood.save();
        res.json(savedMood);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};

// Get User Moods
exports.getMoods = async (req, res) => {
    try {
        const moods = await Mood.find({ user: req.user.id }).sort({ createdAt: -1 });
        res.json(moods);
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};
