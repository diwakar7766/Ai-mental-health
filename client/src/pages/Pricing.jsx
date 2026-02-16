import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Check, X, Video, Mic, Calendar, Users, BarChart3, Zap, Crown } from 'lucide-react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import useAuthStore from '../store/authStore';

const Pricing = () => {
    const [plans, setPlans] = useState(null);
    const [billing, setBilling] = useState('monthly');
    const [loading, setLoading] = useState(true);
    const { isAuthenticated, user } = useAuthStore();

    useEffect(() => {
        fetchPlans();
    }, []);

    const fetchPlans = async () => {
        try {
            const res = await axios.get('http://localhost:5000/api/subscription/plans');
            setPlans(res.data.plans);
        } catch (err) {
            console.error('Error fetching plans:', err);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    return (
        <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-gray-50">
            {/* Header */}
            <section className="py-16 px-4">
                <div className="max-w-5xl mx-auto text-center">
                    <motion.h1
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-5xl md:text-6xl font-extrabold text-gray-900 mb-6"
                    >
                        Simple, Transparent <br />
                        <span className="bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">Pricing Plans</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-xl text-gray-600 max-w-3xl mx-auto mb-8"
                    >
                        Choose the perfect plan for your mental wellness journey. Start free, upgrade anytime.
                    </motion.p>

                    {/* Billing Toggle */}
                    <div className="flex justify-center gap-4">
                        <button
                            onClick={() => setBilling('monthly')}
                            className={`px-6 py-2 rounded-lg font-semibold transition-all ${
                                billing === 'monthly'
                                    ? 'bg-blue-500 text-white shadow-lg'
                                    : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-500'
                            }`}
                        >
                            Monthly
                        </button>
                        <button
                            onClick={() => setBilling('annual')}
                            className={`px-6 py-2 rounded-lg font-semibold transition-all relative ${
                                billing === 'annual'
                                    ? 'bg-blue-500 text-white shadow-lg'
                                    : 'bg-white text-gray-700 border border-gray-200 hover:border-blue-500'
                            }`}
                        >
                            Annual
                            <span className="absolute -top-3 -right-3 bg-red-500 text-white text-xs px-2 py-1 rounded-full">Save 30%</span>
                        </button>
                    </div>
                </div>
            </section>

            {/* Pricing Cards */}
            <section className="py-12 px-4">
                <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-8">
                    {/* Free Plan */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="bg-white rounded-2xl border border-gray-200 p-8 hover:shadow-lg transition-shadow"
                    >
                        <div className="mb-8">
                            <h3 className="text-2xl font-bold text-gray-900 mb-2">Free</h3>
                            <p className="text-gray-600 mb-4">Perfect for getting started</p>
                            <div className="flex items-baseline gap-2 mb-6">
                                <span className="text-5xl font-bold text-gray-900">$0</span>
                                <span className="text-gray-600">/month</span>
                            </div>
                            {isAuthenticated && user?.subscriptionTier === 'free' ? (
                                <button className="w-full py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold cursor-not-allowed">
                                    Current Plan
                                </button>
                            ) : (
                                <Link
                                    to={isAuthenticated ? '/dashboard' : '/register'}
                                    className="w-full block text-center py-3 bg-gray-100 text-gray-700 rounded-lg font-semibold hover:bg-gray-200 transition-colors"
                                >
                                    {isAuthenticated ? 'Switch to Free' : 'Get Started'}
                                </Link>
                            )}
                        </div>

                        <div className="space-y-4">
                            <h4 className="font-semibold text-gray-900 mb-4">Features:</h4>
                            {plans?.free?.features?.map((feature, idx) => (
                                <div key={idx} className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                                    <span className="text-gray-700">{feature}</span>
                                </div>
                            ))}
                            <div className="border-t pt-4 mt-4">
                                <h4 className="font-semibold text-gray-900 mb-2">Limitations:</h4>
                                {plans?.free?.limitations?.map((limit, idx) => (
                                    <div key={idx} className="flex items-start gap-3 mb-3">
                                        <X className="w-5 h-5 text-gray-400 flex-shrink-0 mt-0.5" />
                                        <span className="text-gray-600 text-sm">{limit}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </motion.div>

                    {/* Premium Plan */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-2xl p-8 text-white shadow-2xl relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 bg-yellow-400 text-gray-900 px-4 py-1 rounded-bl-lg font-bold flex items-center gap-1">
                            <Crown className="w-4 h-4" /> Recommended
                        </div>

                        <div className="mb-8">
                            <h3 className="text-2xl font-bold mb-2 flex items-center gap-2">
                                <Zap className="w-6 h-6" /> Premium
                            </h3>
                            <p className="text-blue-200 mb-4">Unlock professional support</p>
                            <div className="flex items-baseline gap-2 mb-6">
                                <span className="text-5xl font-bold">
                                    ${billing === 'monthly' ? plans?.premium?.price : (plans?.premium?.priceAnnual?.toFixed(2) || '99.99')}
                                </span>
                                <span className="text-blue-200">/{billing === 'monthly' ? 'month' : 'year'}</span>
                            </div>
                            {isAuthenticated && user?.subscriptionTier === 'premium' ? (
                                <button className="w-full py-3 bg-white/20 text-white rounded-lg font-semibold cursor-not-allowed border border-white/30">
                                    Current Plan
                                </button>
                            ) : (
                                <Link
                                    to={isAuthenticated ? '/upgrade-premium' : '/register'}
                                    className="w-full block text-center py-3 bg-white text-blue-600 rounded-lg font-semibold hover:bg-gray-100 transition-colors"
                                >
                                    {isAuthenticated ? 'Upgrade Now' : 'Start Free Trial'}
                                </Link>
                            )}
                        </div>

                        <div className="space-y-4">
                            <h4 className="font-semibold mb-4 flex items-center gap-2">
                                <Zap className="w-5 h-5" /> Premium Features:
                            </h4>
                            {plans?.premium?.features?.map((feature, idx) => (
                                <div key={idx} className="flex items-start gap-3">
                                    <Check className="w-5 h-5 text-yellow-300 flex-shrink-0 mt-0.5" />
                                    <span className="text-blue-100">{feature}</span>
                                </div>
                            ))}
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Features Comparison */}
            <section className="py-16 px-4 bg-white">
                <div className="max-w-5xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">Feature Comparison</h2>
                    <div className="overflow-x-auto">
                        <table className="w-full">
                            <thead>
                                <tr className="border-b-2 border-gray-200">
                                    <th className="text-left py-4 px-4 font-semibold text-gray-900">Feature</th>
                                    <th className="text-center py-4 px-4 font-semibold text-gray-900">Free</th>
                                    <th className="text-center py-4 px-4 font-semibold text-gray-900">Premium</th>
                                </tr>
                            </thead>
                            <tbody>
                                <FeatureRow feature="AI Chat Support" free="5/day" premium="Unlimited" />
                                <FeatureRow feature="Mood Tracking" free={<Check className="w-5 h-5 text-green-500 mx-auto" />} premium={<Check className="w-5 h-5 text-green-500 mx-auto" />} />
                                <FeatureRow feature="Video Calls" free={<X className="w-5 h-5 text-red-500 mx-auto" />} premium={<Check className="w-5 h-5 text-green-500 mx-auto" />} />
                                <FeatureRow feature="Voice Calls" free={<X className="w-5 h-5 text-red-500 mx-auto" />} premium={<Check className="w-5 h-5 text-green-500 mx-auto" />} />
                                <FeatureRow feature="Therapist Access" free={<X className="w-5 h-5 text-red-500 mx-auto" />} premium={<Check className="w-5 h-5 text-green-500 mx-auto" />} />
                                <FeatureRow feature="Priority Support" free={<X className="w-5 h-5 text-red-500 mx-auto" />} premium={<Check className="w-5 h-5 text-green-500 mx-auto" />} />
                                <FeatureRow feature="Advanced Analytics" free={<X className="w-5 h-5 text-red-500 mx-auto" />} premium={<Check className="w-5 h-5 text-green-500 mx-auto" />} />
                                <FeatureRow feature="Call Recordings" free={<X className="w-5 h-5 text-red-500 mx-auto" />} premium={<Check className="w-5 h-5 text-green-500 mx-auto" />} />
                                <FeatureRow feature="Session Notes" free={<X className="w-5 h-5 text-red-500 mx-auto" />} premium={<Check className="w-5 h-5 text-green-500 mx-auto" />} />
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-16 px-4">
                <div className="max-w-3xl mx-auto">
                    <h2 className="text-3xl font-bold text-center mb-12">Frequently Asked Questions</h2>
                    <div className="space-y-6">
                        <FAQItem 
                            question="Can I switch between plans anytime?"
                            answer="Yes! You can upgrade or downgrade your plan at any time. Changes take effect immediately."
                        />
                        <FAQItem 
                            question="Is there a free trial for Premium?"
                            answer="Yes, all users get a 7-day free trial of Premium features. No credit card required to start."
                        />
                        <FAQItem 
                            question="What payment methods do you accept?"
                            answer="We accept all major credit cards, debit cards, and PayPal. All transactions are secure and encrypted."
                        />
                        <FAQItem 
                            question="Do you offer refunds?"
                            answer="Yes, we offer a 30-day money-back guarantee if you're not satisfied with Premium."
                        />
                    </div>
                </div>
            </section>
        </div>
    );
};

const FeatureRow = ({ feature, free, premium }) => (
    <tr className="border-b border-gray-100 hover:bg-gray-50">
        <td className="py-4 px-4 font-medium text-gray-900">{feature}</td>
        <td className="py-4 px-4 text-center text-gray-700">{free}</td>
        <td className="py-4 px-4 text-center text-gray-700">{premium}</td>
    </tr>
);

const FAQItem = ({ question, answer }) => (
    <div className="bg-white rounded-lg p-6 border border-gray-200">
        <h3 className="font-semibold text-gray-900 mb-2">{question}</h3>
        <p className="text-gray-600">{answer}</p>
    </div>
);

export default Pricing;
