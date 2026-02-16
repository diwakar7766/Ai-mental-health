import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MessageCircle, Video, Activity, Shield } from 'lucide-react';
import Navbar from '../components/Navbar';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 to-white">
            <Navbar />

            {/* Hero Section */}
            <section className="pt-20 pb-32 px-4">
                <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.5 }}
                        className="md:w-1/2 space-y-6"
                    >
                        <div className="inline-block px-4 py-2 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold">
                            AI-Powered Mental Wellness
                        </div>
                        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
                            Your Personal <br />
                            <span className="text-blue-500">Mental Clarity</span> Companion
                        </h1>
                        <p className="text-xl text-gray-600 max-w-lg">
                            Talk to our empathetic AI, track your mood, and access professional support whenever you need it. Secure, private, and always available.
                        </p>
                        <div className="flex gap-4">
                            <Link to="/register" className="px-8 py-4 bg-blue-500 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/30 hover:bg-blue-600 transition-transform hover:-translate-y-1">
                                Start for Free
                            </Link>
                            <Link to="/about" className="px-8 py-4 bg-white text-gray-700 border border-gray-200 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
                                Learn More
                            </Link>
                        </div>
                    </motion.div>

                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="md:w-1/2 mt-12 md:mt-0 relative"
                    >
                        {/* Abstract Decorative Elements */}
                        <div className="absolute top-0 right-0 w-72 h-72 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
                        <div className="absolute top-0 left-0 w-72 h-72 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
                        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-teal-300 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>

                        <img
                            src="https://images.unsplash.com/photo-1543269865-cbf427effbad?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                            alt="Mental Health Illustration"
                            className="relative rounded-3xl shadow-2xl z-10 w-full max-w-md mx-auto transform rotate-2 hover:rotate-0 transition-transform duration-500"
                        />
                    </motion.div>
                </div>
            </section>

            {/* Features Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">Comprehensive Support Tools</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto">Everything you need to maintain your mental well-being in one secure platform.</p>
                    </div>

                    <div className="grid md:grid-cols-4 gap-8">
                        <FeatureCard
                            icon={<MessageCircle className="w-8 h-8 text-white" />}
                            color="bg-purple-500"
                            title="AI Chat Support"
                            desc="24/7 distinct conversational support for immediate anxiety relief."
                        />
                        <FeatureCard
                            icon={<Activity className="w-8 h-8 text-white" />}
                            color="bg-green-500"
                            title="Mood Tracking"
                            desc="Visualize your emotional trends and identify triggers over time."
                        />
                        <FeatureCard
                            icon={<Video className="w-8 h-8 text-white" />}
                            color="bg-blue-500"
                            title="Video Sessions"
                            desc="Connect with licensed therapists for professional counseling."
                        />
                        <FeatureCard
                            icon={<Shield className="w-8 h-8 text-white" />}
                            color="bg-orange-500"
                            title="Secure & Private"
                            desc="Bank-grade encryption ensures your data remains 100% confidential."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, color, title, desc }) => (
    <motion.div
        whileHover={{ y: -5 }}
        className="p-6 bg-gray-50 rounded-2xl border border-gray-100 hover:shadow-xl transition-all"
    >
        <div className={`w-14 h-14 ${color} rounded-xl flex items-center justify-center mb-6 shadow-lg`}>
            {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
    </motion.div>
);

export default LandingPage;
