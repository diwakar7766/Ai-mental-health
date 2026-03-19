import React from 'react';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { MessageCircle, Video, Activity, Shield, Mic, Check,Gamepad2 } from 'lucide-react';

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
    badge: 'free',
  },
  {
    icon: <Mic className="w-8 h-8 text-white" />,
    color: 'bg-pink-500',
    title: 'Voice Calls',
    desc: 'Talk directly with mental health professionals via secure voice.',
    badge: 'free',
  },
  {
    icon: <Gamepad2 className="w-8 h-8 text-white" />,
    color: 'bg-green-500',
    title: 'Game Content',
    desc: 'Connect with verified hospitals & psychologists across India.  users only.',
    badge: 'free',
  },
  {
    icon: <Shield className="w-8 h-8 text-white" />,
    color: 'bg-yellow-500',
    title: ' Care Connect',
    desc: 'Connect with verified hospitals & psychologists across India. users only.',
    badge: 'free',
  },
];

const Features = () => {
  const navigate = useNavigate();
  // Map feature titles to navigation actions
  const handleFeatureClick = (title) => {
    if (title === 'AI Chat') navigate('/dashboard');
    else if (title === 'Mood Tracking') navigate('/dashboard?tab=mood');
    else if (title === 'Video Therapy') navigate('/dashboard?tab=video');
    else if (title === 'Voice Calls') navigate('/dashboard?tab=video');
    else if (title === 'Premium Care Connect') navigate('/dashboard?tab=premium-care');
  };
  return (
    <div className="min-h-screen bg-gradient-to-b from-blue-50 via-white to-gray-50">
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Comprehensive Mental Wellness Tools</h2>
            <p className="text-gray-600 max-w-2xl mx-auto text-lg">Everything you need for better mental health in one secure, beautiful platform.</p>
          </div>
          <div className="grid ">
            {features.map((f, idx) => (
              <FeatureCard
                key={idx}
                {...f}
                onClick={() => handleFeatureClick(f.title)}
                clickable={true}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

const FeatureCard = ({ icon, color, title, desc, badge, onClick, clickable }) => (
  <motion.div
    whileHover={{ y: clickable ? -8 : 0 }}
    className={`p-6 bg-white rounded-2xl border border-gray-100 hover:shadow-xl transition-all group ${clickable ? 'cursor-pointer ring-2 ring-blue-200' : ''}`}
    onClick={onClick}
    tabIndex={clickable ? 0 : undefined}
    role={clickable ? 'button' : undefined}
    onKeyPress={clickable ? (e) => { if (e.key === 'Enter' || e.key === ' ') onClick(); } : undefined}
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
