import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { Smile, Frown, Meh, Save, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';

const MoodTracker = () => {
    const [moods, setMoods] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedMood, setSelectedMood] = useState('');
    const [note, setNote] = useState('');
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        fetchMoods();
    }, []);

    const fetchMoods = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:5000/api/moods', {
                headers: { 'x-auth-token': token }
            });
            setMoods(res.data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!selectedMood) return;

        setSubmitting(true);
        try {
            const token = localStorage.getItem('token');
            await axios.post('http://localhost:5000/api/moods',
                { mood: selectedMood, note },
                { headers: { 'x-auth-token': token } }
            );
            setNote('');
            setSelectedMood('');
            fetchMoods();
        } catch (err) {
            console.error(err);
        } finally {
            setSubmitting(false);
        }
    };

    const moodOptions = [
        { value: 'Happy', icon: <Smile className="w-8 h-8" />, color: 'bg-green-100 text-green-600 border-green-200' },
        { value: 'Calm', icon: <Meh className="w-8 h-8" />, color: 'bg-blue-100 text-blue-600 border-blue-200' },
        { value: 'Sad', icon: <Frown className="w-8 h-8" />, color: 'bg-gray-100 text-gray-600 border-gray-200' },
        { value: 'Anxious', icon: <Meh className="w-8 h-8" />, color: 'bg-orange-100 text-orange-600 border-orange-200' },
    ];

    // Transform data for chart
    const chartData = moods.slice().reverse().map(m => ({
        date: new Date(m.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        value: m.mood === 'Happy' ? 5 : m.mood === 'Calm' ? 4 : m.mood === 'Neutral' ? 3 : m.mood === 'Anxious' ? 2 : 1
    }));

    return (
        <div className="space-y-8">
            <div className="grid md:grid-cols-3 gap-8">
                {/* Mood Input Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="md:col-span-1 bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
                >
                    <h3 className="text-xl font-bold text-gray-900 mb-6">How are you feeling?</h3>
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <div className="grid grid-cols-2 gap-3">
                            {moodOptions.map((option) => (
                                <button
                                    key={option.value}
                                    type="button"
                                    onClick={() => setSelectedMood(option.value)}
                                    className={`p-4 rounded-xl border flex flex-col items-center gap-2 transition-all ${selectedMood === option.value
                                            ? `${option.color} ring-2 ring-offset-2 ring-blue-500`
                                            : 'bg-white border-gray-100 hover:bg-gray-50 text-gray-400'
                                        }`}
                                >
                                    {option.icon}
                                    <span className="text-sm font-medium">{option.value}</span>
                                </button>
                            ))}
                        </div>

                        <textarea
                            value={note}
                            onChange={(e) => setNote(e.target.value)}
                            placeholder="Add a note (optional)..."
                            className="w-full p-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none resize-none h-24"
                        />

                        <button
                            type="submit"
                            disabled={submitting || !selectedMood}
                            className="w-full py-3 bg-gray-900 text-white rounded-xl font-medium hover:bg-black transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                        >
                            {submitting ? <Loader2 className="animate-spin" /> : <><Save size={18} /> Log Mood</>}
                        </button>
                    </form>
                </motion.div>

                {/* Chart Card */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="md:col-span-2 bg-white p-6 rounded-2xl shadow-sm border border-gray-100"
                >
                    <h3 className="text-xl font-bold text-gray-900 mb-6">Mood Trends</h3>
                    <div className="h-64 md:h-80 w-full">
                        <ResponsiveContainer width="100%" height="100%">
                            <AreaChart data={chartData}>
                                <defs>
                                    <linearGradient id="colorMood" x1="0" y1="0" x2="0" y2="1">
                                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.1} />
                                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                    </linearGradient>
                                </defs>
                                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
                                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} />
                                <YAxis hide domain={[0, 6]} />
                                <Tooltip
                                    contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                                />
                                <Area
                                    type="monotone"
                                    dataKey="value"
                                    stroke="#3b82f6"
                                    strokeWidth={3}
                                    fillOpacity={1}
                                    fill="url(#colorMood)"
                                />
                            </AreaChart>
                        </ResponsiveContainer>
                    </div>
                </motion.div>
            </div>

            {/* History List */}
            <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6">
                <h3 className="text-xl font-bold text-gray-900 mb-4">Recent Entries</h3>
                <div className="space-y-4">
                    {moods.map((m) => (
                        <div key={m._id} className="flex items-start gap-4 p-4 rounded-xl bg-gray-50">
                            <div className={`p-2 rounded-lg ${m.mood === 'Happy' ? 'bg-green-100 text-green-600' :
                                    m.mood === 'Sad' ? 'bg-gray-200 text-gray-600' :
                                        'bg-blue-100 text-blue-600'
                                }`}>
                                {m.mood === 'Happy' ? <Smile size={20} /> : m.mood === 'Sad' ? <Frown size={20} /> : <Meh size={20} />}
                            </div>
                            <div>
                                <div className="flex items-center gap-2 mb-1">
                                    <span className="font-semibold text-gray-900">{m.mood}</span>
                                    <span className="text-xs text-gray-500">
                                        {new Date(m.createdAt).toLocaleString()}
                                    </span>
                                </div>
                                {m.note && <p className="text-gray-600 text-sm">{m.note}</p>}
                            </div>
                        </div>
                    ))}
                    {moods.length === 0 && <p className="text-gray-400 text-center py-4">No mood entries yet. Start logging!</p>}
                </div>
            </div>
        </div>
    );
};

export default MoodTracker;
