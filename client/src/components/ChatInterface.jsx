import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ChatInterface = () => {
    const [messages, setMessages] = useState([]);
    const [input, setInput] = useState('');
    const [loading, setLoading] = useState(false);
    const messagesEndRef = useRef(null);

    useEffect(() => {
        fetchChats();
    }, []);

    useEffect(() => {
        scrollToBottom();
    }, [messages]);

    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    };

    const fetchChats = async () => {
        try {
            const token = localStorage.getItem('token');
            const res = await axios.get('http://localhost:5000/api/chat', {
                headers: { 'x-auth-token': token }
            });
            setMessages(res.data);
        } catch (err) {
            console.error(err);
        }
    };

    const [suggestion, setSuggestion] = useState(null);
    const [prescription, setPrescription] = useState(null);

    const sendMessage = async (e) => {
        e.preventDefault();
        if (!input.trim()) return;

        const tempMessage = {
            _id: Date.now(),
            message: input,
            sender: 'user',
            createdAt: new Date().toISOString()
        };

        setMessages(prev => [...prev, tempMessage]);
        setInput('');
        setLoading(true);
        setSuggestion(null);
        setPrescription(null);

        try {
            const token = localStorage.getItem('token');
            const res = await axios.post('http://localhost:5000/api/gemini-chat',
                { message: tempMessage.message },
                { headers: { 'x-auth-token': token } }
            );
            const aiMsg = res.data.messages[1]; // The second one is AI
            setMessages(prev => [...prev, aiMsg]);
            if (res.data.suggestion) setSuggestion(res.data.suggestion);
            if (res.data.prescription) setPrescription(res.data.prescription);

        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="flex flex-col h-[600px] bg-gradient-to-br from-blue-50 via-white to-gray-100 rounded-2xl shadow-lg border border-gray-100 overflow-hidden transition-shadow duration-300 hover:shadow-2xl">
            {/* Chat Header */}
            <div className="bg-blue-600 p-4 flex items-center gap-3 shadow-md">
                <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white">
                    <Bot size={24} />
                </div>
                <div>
                    <h3 className="font-bold text-white">Mindful Companion</h3>
                    <p className="text-blue-100 text-xs">Always here to listen</p>
                </div>
            </div>

            {/* Messages Area */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-transparent">
                {messages.length === 0 && (
                    <div className="text-center text-gray-400 mt-20">
                        <Bot size={48} className="mx-auto mb-2 opacity-50" />
                        <p>Start a conversation. I'm listening.</p>
                    </div>
                )}

                <AnimatePresence>
                    {messages.map((msg) => (
                        <motion.div
                            key={msg._id}
                            initial={{ opacity: 0, scale: 0.95, y: 20 }}
                            animate={{ opacity: 1, scale: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95, y: 20 }}
                            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
                            className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                        >
                            <div className={`max-w-[80%] rounded-2xl p-4 shadow-md transition-all duration-200 ${msg.sender === 'user'
                                ? 'bg-blue-500 text-white rounded-tr-none'
                                : 'bg-white text-gray-800 border border-gray-100 rounded-tl-none'
                                }`}>
                                <p className="leading-relaxed whitespace-pre-line">{msg.message}</p>
                                <span className={`text-[10px] mt-1 block opacity-70 ${msg.sender === 'user' ? 'text-blue-100' : 'text-gray-400'
                                    }`}>
                                    {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                        </motion.div>
                    ))}
                </AnimatePresence>

                {/* Suggestion and Prescription Display */}
                {suggestion && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-start"
                    >
                        <div className="max-w-[80%] bg-green-50 border border-green-200 text-green-900 rounded-2xl rounded-tl-none p-4 mt-2 shadow-sm">
                            <strong>Suggestion:</strong> <span>{suggestion}</span>
                        </div>
                    </motion.div>
                )}
                {prescription && (
                    <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="flex justify-start"
                    >
                        <div className="max-w-[80%] bg-blue-50 border border-blue-200 text-blue-900 rounded-2xl rounded-tl-none p-4 mt-2 shadow-sm">
                            <strong>Prescription:</strong> <span>{prescription}</span>
                        </div>
                    </motion.div>
                )}

                {loading && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="flex justify-start"
                    >
                        <div className="bg-white p-4 rounded-2xl rounded-tl-none shadow-sm border border-gray-100">
                            <Loader2 className="animate-spin text-gray-400 w-5 h-5" />
                        </div>
                    </motion.div>
                )}
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <form onSubmit={sendMessage} className="p-4 bg-white border-t border-gray-100 flex gap-2">
                <motion.input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Type your message..."
                    className="flex-1 bg-gray-50 border border-gray-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:bg-white transition-all shadow-sm"
                    whileFocus={{ scale: 1.03, boxShadow: '0 0 0 2px #3b82f6' }}
                />
                <motion.button
                    type="submit"
                    disabled={!input.trim() || loading}
                    className="bg-blue-600 text-white p-3 rounded-xl hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md"
                    whileTap={{ scale: 0.95 }}
                >
                    <Send size={20} />
                </motion.button>
            </form>
        </div>
    );
};

export default ChatInterface;
