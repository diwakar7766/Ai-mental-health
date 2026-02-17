import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { MessageCircle, Video, Activity, Shield, Mic, Calendar, BarChart3, Users, Crown, Star, ArrowRight, Check } from 'lucide-react';

const LandingPage = () => {
    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-gray-50">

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
                            🚀 AI-Powered Mental Wellness Platform
                        </div>
                        <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 leading-tight">
                            AI For  <br />
                            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-teal-500">Mental Health</span> Companion
                        </h1>
                        <p className="text-xl text-gray-600 max-w-lg">
                            Talk to our empathetic AI, connect with licensed therapists via video/voice, track your mood, and build lasting mental wellness habits. Secure, private, professional.
                        </p>
                        <div className="flex gap-4 flex-wrap">
                            <Link to="/register" className="px-8 py-4 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-xl font-semibold shadow-lg shadow-blue-500/30 hover:shadow-xl hover:shadow-blue-500/40 transition-all hover:-translate-y-1 flex items-center gap-2">
                                Start Free Trial <ArrowRight className="w-5 h-5" />
                            </Link>
                            <Link to="/pricing" className="px-8 py-4 bg-white text-gray-700 border border-gray-300 rounded-xl font-semibold hover:bg-gray-50 transition-colors">
                                View Pricing
                            </Link>
                        </div>
                        <div className="flex gap-6 pt-4">
                            <div>
                                <p className="text-2xl font-bold text-gray-900">10K+</p>
                                <p className="text-gray-600">Active Users</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-900">4.9⭐</p>
                                <p className="text-gray-600">User Rating</p>
                            </div>
                            <div>
                                <p className="text-2xl font-bold text-gray-900">24/7</p>
                                <p className="text-gray-600">AI Support</p>
                            </div>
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
                            className="relative h-[350px] rounded-3xl shadow-2xl z-10 w-full max-w-md mx-autoFF transform hover:scale-105 transition-all duration-500 ease-in-out"

                        />
                    </motion.div>
                </div>
            </section>

            {/* Core Features Section */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">Comprehensive Mental Wellness Tools</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">Everything you need for better mental health in one secure, beautiful platform.</p>
                    </div>

                    <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
                        <FeatureCard
                            icon={<MessageCircle className="w-8 h-8 text-white" />}
                            color="bg-purple-500"
                            title="AI Chat"
                            desc="24/7 instant AI support, available anytime you need someone to talk to."
                            badge="Free"
                        />
                        <FeatureCard
                            icon={<Activity className="w-8 h-8 text-white" />}
                            color="bg-green-500"
                            title="Mood Tracking"
                            desc="Monitor emotional patterns & identify triggers with advanced analytics."
                            badge="Free"
                        />
                        <FeatureCard
                            icon={<Video className="w-8 h-8 text-white" />}
                            color="bg-blue-500"
                            title="Video Therapy"
                            desc="Connect with licensed therapists for professional counseling sessions."
                            badge="Premium"
                        />
                        <FeatureCard
                            icon={<Mic className="w-8 h-8 text-white" />}
                            color="bg-pink-500"
                            title="Voice Calls"
                            desc="Talk directly with mental health professionals via secure voice."
                            badge="Premium"
                        />
                    </div>
                </div>
            </section>

            {/* Premium Features Highlight */}
            <section className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="grid md:grid-cols-2 gap-12 items-center">
                        <motion.div
                            initial={{ opacity: 0, x: -30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                        >
                            <div className="flex items-center gap-3 mb-6">
                                <Crown className="w-8 h-8 text-yellow-500" />
                                <h3 className="text-3xl font-bold text-gray-900">Premium Features</h3>
                            </div>
                            <p className="text-gray-600 mb-8 text-lg">Unlock professional mental health support with our premium subscription.</p>

                            <div className="space-y-4">
                                {[
                                    'Video calls with licensed therapists',
                                    'High-quality voice calling',
                                    'Session recordings & notes',
                                    'Appointment scheduling',
                                    'Advanced mood analytics & reports',
                                    'Priority email support',
                                    'Unlimited AI chat access',
                                    'Export mental health data'
                                ].map((feature, idx) => (
                                    <div key={idx} className="flex items-center gap-3">
                                        <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                                        <span className="text-gray-700">{feature}</span>
                                    </div>
                                ))}
                            </div>

                            <Link
                                to="/pricing"
                                className="mt-8 inline-flex items-center gap-2 px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                            >
                                Explore Plans <ArrowRight className="w-5 h-5" />
                            </Link>
                        </motion.div>

                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="bg-white rounded-2xl p-8 shadow-xl"
                        >
                            <div className="text-center mb-8">
                                <div className="inline-block px-4 py-2 bg-yellow-100 text-yellow-700 rounded-full font-semibold mb-4">
                                    Most Popular
                                </div>
                                <h4 className="text-3xl font-bold text-gray-900 mb-2">Premium</h4>
                                <div className="flex items-baseline gap-2 justify-center">
                                    <span className="text-4xl font-bold text-gray-900">$9.99</span>
                                    <span className="text-gray-600">/month</span>
                                </div>
                                <p className="text-gray-600 mt-2">or $99.99/year (save 30%)</p>
                            </div>

                            <Link
                                to="/register"
                                className="w-full block text-center px-6 py-3 bg-blue-600 text-white rounded-lg font-semibold hover:bg-blue-700 transition-colors mb-6"
                            >
                                Start 7-Day Free Trial
                            </Link>

                            <div className="text-center text-sm text-gray-500">
                                No credit card required • Cancel anytime
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* Why Choose Us */}
            <section className="py-20 bg-white">
                <div className="max-w-7xl mx-auto px-4">
                    <div className="text-center mb-16">
                        <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Choose MindfulAI</h2>
                        <p className="text-gray-600 max-w-2xl mx-auto text-lg">Trusted by thousands for professional mental health support</p>
                    </div>

                    <div className="grid md:grid-cols-3 gap-8">
                        <WhyCard
                            icon={<Shield className="w-8 h-8 text-blue-600" />}
                            title="Bank-Grade Security"
                            description="End-to-end encryption ensures your mental health data stays completely private and secure."
                        />
                        <WhyCard
                            icon={<Users className="w-8 h-8 text-blue-600" />}
                            title="Licensed Professionals"
                            description="Connect with verified therapists and counselors who are fully licensed and experienced."
                        />
                        <WhyCard
                            icon={<BarChart3 className="w-8 h-8 text-blue-600" />}
                            title="Data-Driven Insights"
                            description="Get actionable mental health insights backed by scientific research and AI analysis."
                        />
                    </div>
                </div>
            </section>

            {/* Testimonials */}
            <section className="py-20 bg-gray-50">
                <div className="max-w-5xl mx-auto px-4">
                    <h2 className="text-4xl font-bold text-center text-gray-900 mb-16">User Testimonials</h2>

                    <div className="grid md:grid-cols-3 gap-8">
                        {[
                            {
                                name: "Sarah Johnson",
                                role: "Meditation Enthusiast",
                                text: "MindfulAI changed my life. The combination of AI support and access to real therapists is incredible.",
                                rating: 5
                            },
                            {
                                name: "Mike Chen",
                                role: "Anxiety Sufferer",
                                text: "Finally found a platform that truly understands my needs. The video calls with therapists are so convenient.",
                                rating: 5
                            },
                            {
                                name: "Emma Wilson",
                                role: "Mental Health Advocate",
                                text: "Absolutely professional service. The security and privacy measures give me complete peace of mind.",
                                rating: 5
                            }
                        ].map((testimonial, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.2 }}
                                className="bg-white rounded-xl p-6 shadow-lg"
                            >
                                <div className="flex gap-1 mb-4">
                                    {[...Array(testimonial.rating)].map((_, i) => (
                                        <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                                    ))}
                                </div>
                                <p className="text-gray-700 mb-4 italic">"{testimonial.text}"</p>
                                <div>
                                    <p className="font-semibold text-gray-900">{testimonial.name}</p>
                                    <p className="text-sm text-gray-500">{testimonial.role}</p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20 bg-gradient-to-r from-blue-600 to-blue-800 text-white">
                <div className="max-w-4xl mx-auto px-4 text-center">
                    <h2 className="text-4xl font-bold mb-6">Ready to Start Your Mental Wellness Journey?</h2>
                    <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">Join thousands of users who've already improved their mental health with MindfulAI</p>
                    <div className="flex gap-4 justify-center flex-wrap">
                        <Link to="/register" className="px-8 py-4 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                            Start Free Trial
                        </Link>
                        <Link to="/pricing" className="px-8 py-4 bg-blue-500 text-white border border-white rounded-lg font-semibold hover:bg-blue-700 transition-colors">
                            View Pricing
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureCard = ({ icon, color, title, desc, badge }) => (
    <motion.div
        whileHover={{ y: -8 }}
        className="p-6 bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all group"
    >
        <div className="flex items-start justify-between mb-4">
            <div className={`w-14 h-14 ${color} rounded-xl flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform`}>
                {icon}
            </div>
            {badge && (
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${
                    badge === 'Premium' 
                        ? 'bg-yellow-100 text-yellow-700' 
                        : 'bg-green-100 text-green-700'
                }`}>
                    {badge}
                </span>
            )}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-2">{title}</h3>
        <p className="text-gray-600 text-sm leading-relaxed">{desc}</p>
    </motion.div>
);

const WhyCard = ({ icon, title, description }) => (
    <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-white rounded-xl p-8 text-center border border-gray-200 hover:shadow-lg transition-shadow"
    >
        <div className="flex justify-center mb-4">
            {icon}
        </div>
        <h3 className="text-xl font-bold text-gray-900 mb-3">{title}</h3>
        <p className="text-gray-600">{description}</p>
    </motion.div>
);

export default LandingPage;
