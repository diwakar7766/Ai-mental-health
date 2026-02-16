import React from 'react';
import { motion } from 'framer-motion';
import { MessageCircle, Video, Activity, Shield, Mic, Check } from 'lucide-react';

const features = [
  {
    icon: <MessageCircle className="w-8 h-8 text-white" />,
    color: 'bg-purple-500',
    title: 'AI Chat',
    desc: '24/7 instant AI support, available anytime you need someone to talk to.',
    badge: 'Free',
  },
  {
    icon: <Activity className="w-8 h-8 text-white" />,
    color: 'bg-green-500',
    title: 'Mood Tracking',
    desc: 'Monitor emotional patterns & identify triggers with advanced analytics.',
    badge: 'Free',
  },
  {
    icon: <Video className="w-8 h-8 text-white" />,
    color: 'bg-blue-500',
    title: 'Video Therapy',
    desc: 'Connect with licensed therapists for professional counseling sessions.',
    badge: 'Premium',
  },
  {
    icon: <Mic className="w-8 h-8 text-white" />,
    color: 'bg-pink-500',
    title: 'Voice Calls',
    desc: 'Talk directly with mental health professionals via secure voice.',
    badge: 'Premium',
  },
];

const premiumFeatures = [
  'Video calls with licensed therapists',
  'High-quality voice calling',
  'Session recordings & notes',
  'Appointment scheduling',
  'Advanced mood analytics & reports',
  'Priority email support',
  'Unlimited AI chat access',
  'Export mental health data',
];

const Features = () => (
  <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-gray-50">
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Comprehensive Mental Wellness Tools</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-lg">Everything you need for better mental health in one secure, beautiful platform.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((f, idx) => (
            <FeatureCard key={idx} {...f} />
          ))}
        </div>
      </div>
    </section>
    <section className="py-20 bg-gradient-to-r from-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <div className="flex items-center gap-3 mb-6">
              <h3 className="text-3xl font-bold text-gray-900">Premium Features</h3>
            </div>
            <p className="text-gray-600 mb-8 text-lg">Unlock professional mental health support with our premium subscription.</p>
            <div className="space-y-4">
              {premiumFeatures.map((feature, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  </div>
);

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

export default Features;
