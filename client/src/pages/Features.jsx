import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useTransform } from 'framer-motion';
import { MessageCircle, Video, Activity, Shield, Mic, Gamepad2, ArrowRight, Sparkles, ChevronRight } from 'lucide-react';

const features = [
  {
    icon: MessageCircle,
    gradient: 'from-sky-400 to-cyan-500',
    glow: 'rgba(14,165,233,0.35)',
    lightBg: 'from-sky-50 to-cyan-50',
    border: 'border-sky-100',
    accent: 'text-sky-600',
    badgeBg: 'bg-sky-50 text-sky-700 border-sky-200',
    title: 'AI Chat',
    desc: '24/7 instant AI support, available anytime you need someone to talk to.',
    badge: 'Free',
    stat: '24/7',
    statLabel: 'Availability',
  },
  {
    icon: Activity,
    gradient: 'from-emerald-400 to-teal-500',
    glow: 'rgba(16,185,129,0.35)',
    lightBg: 'from-emerald-50 to-teal-50',
    border: 'border-emerald-100',
    accent: 'text-emerald-600',
    badgeBg: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    title: 'Mood Tracking',
    desc: 'Monitor emotional patterns & identify triggers with advanced analytics.',
    badge: 'Free',
    stat: '30+',
    statLabel: 'Metrics',
  },
  {
    icon: Video,
    gradient: 'from-blue-400 to-indigo-500',
    glow: 'rgba(59,130,246,0.35)',
    lightBg: 'from-blue-50 to-indigo-50',
    border: 'border-blue-100',
    accent: 'text-blue-600',
    badgeBg: 'bg-blue-50 text-blue-700 border-blue-200',
    title: 'Video Therapy',
    desc: 'Connect with licensed therapists for professional counseling sessions.',
    badge: 'Free',
    stat: '500+',
    statLabel: 'Therapists',
  },
  {
    icon: Mic,
    gradient: 'from-pink-400 to-rose-500',
    glow: 'rgba(244,114,182,0.35)',
    lightBg: 'from-pink-50 to-rose-50',
    border: 'border-pink-100',
    accent: 'text-pink-600',
    badgeBg: 'bg-pink-50 text-pink-700 border-pink-200',
    title: 'Voice Calls',
    desc: 'Talk directly with mental health professionals via secure voice.',
    badge: 'Free',
    stat: 'HD',
    statLabel: 'Audio Quality',
  },
  {
    icon: Gamepad2,
    gradient: 'from-violet-400 to-purple-500',
    glow: 'rgba(139,92,246,0.35)',
    lightBg: 'from-violet-50 to-purple-50',
    border: 'border-violet-100',
    accent: 'text-violet-600',
    badgeBg: 'bg-violet-50 text-violet-700 border-violet-200',
    title: 'Game Content',
    desc: 'Connect with verified hospitals & psychologists across India. Users only.',
    badge: 'Free',
    stat: '50+',
    statLabel: 'Activities',
  },
  {
    icon: Shield,
    gradient: 'from-amber-400 to-orange-500',
    glow: 'rgba(251,191,36,0.35)',
    lightBg: 'from-amber-50 to-orange-50',
    border: 'border-amber-100',
    accent: 'text-amber-600',
    badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
    title: 'Care Connect',
    desc: 'Connect with verified hospitals & psychologists across India. Users only.',
    badge: 'Free',
    stat: '200+',
    statLabel: 'Hospitals',
  },
];

/* ── 3D tilt card ── */
function TiltCard({ children, className }) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const rotateX = useTransform(y, [-0.5, 0.5], [8, -8]);
  const rotateY = useTransform(x, [-0.5, 0.5], [-8, 8]);

  const handleMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - rect.left) / rect.width - 0.5);
    y.set((e.clientY - rect.top) / rect.height - 0.5);
  };
  const handleLeave = () => { x.set(0); y.set(0); };

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: 'preserve-3d', perspective: 1000 }}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ── Floating background shapes ── */
function BgShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* grid */}
      <div className="absolute inset-0"
        style={{ backgroundImage: 'linear-gradient(rgba(14,165,233,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(14,165,233,0.04) 1px,transparent 1px)', backgroundSize: '52px 52px' }} />
      {/* orbs */}
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full opacity-30"
        style={{ background: 'radial-gradient(circle,rgba(14,165,233,0.25),transparent 70%)', filter: 'blur(60px)', animation: 'orbA 9s ease-in-out infinite' }} />
      <div className="absolute top-1/3 -right-24 w-80 h-80 rounded-full opacity-25"
        style={{ background: 'radial-gradient(circle,rgba(16,185,129,0.2),transparent 70%)', filter: 'blur(60px)', animation: 'orbB 12s ease-in-out infinite' }} />
      <div className="absolute bottom-10 left-1/3 w-64 h-64 rounded-full opacity-20"
        style={{ background: 'radial-gradient(circle,rgba(139,92,246,0.18),transparent 70%)', filter: 'blur(50px)', animation: 'orbA 15s ease-in-out infinite reverse' }} />
      <style>{`
        @keyframes orbA { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(-24px) scale(1.06)} }
        @keyframes orbB { 0%,100%{transform:translateY(0) scale(1)} 50%{transform:translateY(20px) scale(0.95)} }
      `}</style>
    </div>
  );
}

/* ── Main Page ── */
const Features = () => {
  const navigate = useNavigate();
  const [hoveredIdx, setHoveredIdx] = useState(null);

  const handleFeatureClick = (title) => {
    if (title === 'AI Chat') navigate('/dashboard');
    else if (title === 'Mood Tracking') navigate('/dashboard?tab=mood');
    else if (title === 'Video Therapy') navigate('/dashboard?tab=video');
    else if (title === 'Voice Calls') navigate('/dashboard?tab=video');
    else if (title === 'Care Connect') navigate('/dashboard?tab=premium-care');
  };

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
  };
  const cardVariants = {
    hidden: { opacity: 0, y: 40, scale: 0.96 },
    visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <div className="min-h-screen relative overflow-hidden"
      style={{ fontFamily: "'DM Sans', sans-serif", background: 'linear-gradient(160deg,#f0f9ff 0%,#e0f2fe 35%,#f0fdf4 70%,#f8fafc 100%)' }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fraunces:ital,wght@0,700;1,600&display=swap');
        * { box-sizing: border-box; }

        .feat-card-inner {
          background: rgba(255,255,255,0.78);
          border-radius: 24px;
          border: 1px solid rgba(14,165,233,0.13);
          backdrop-filter: blur(20px);
          box-shadow: 0 8px 32px rgba(14,165,233,0.08), inset 0 1px 0 rgba(255,255,255,0.9);
          transition: box-shadow 0.3s ease, border-color 0.3s ease;
          overflow: hidden; position: relative;
          cursor: pointer;
          padding: 32px;
        }
        .feat-card-inner:hover {
          box-shadow: 0 20px 60px rgba(14,165,233,0.16), inset 0 1px 0 rgba(255,255,255,0.95);
        }

        /* sheen sweep on hover */
        .feat-card-inner::after {
          content: '';
          position: absolute; top: -60%; left: -60%;
          width: 60%; height: 200%;
          background: linear-gradient(105deg, transparent 40%, rgba(255,255,255,0.35) 50%, transparent 60%);
          transform: skewX(-20deg);
          transition: left 0.55s ease;
          pointer-events: none;
        }
        .feat-card-inner:hover::after { left: 130%; }

        /* raised layer for 3D depth */
        .feat-z-layer { transform: translateZ(24px); }

        .badge-free { background: linear-gradient(135deg,#dcfce7,#d1fae5); border:1px solid rgba(16,185,129,0.25); color:#065f46; }
        .badge-premium { background: linear-gradient(135deg,#fef9c3,#fef08a); border:1px solid rgba(234,179,8,0.3); color:#713f12; }

        .stat-chip {
          background: rgba(255,255,255,0.6);
          border: 1px solid rgba(14,165,233,0.12);
          border-radius: 10px; padding: 8px 14px;
          backdrop-filter: blur(8px);
        }

        .hero-chip {
          display: inline-flex; align-items: center; gap: 8px;
          background: rgba(2,132,199,0.08); border:1px solid rgba(2,132,199,0.2);
          padding: 8px 18px; border-radius: 100px;
          font-size: 13px; font-weight: 600; color: #0369a1;
        }

        .arrow-btn {
          display: inline-flex; align-items: center; gap: 6px;
          padding: 7px 14px; border-radius: 10px;
          font-size: 13px; font-weight: 600;
          border: none; cursor: pointer;
          transition: all 0.2s;
        }

        @keyframes pulse-dot { 0%,100%{opacity:1} 50%{opacity:0.4} }
      `}</style>

      <BgShapes />

      {/* ── Hero Header ── */}
      <div className="relative z-10 pt-28 pb-16 text-center px-6">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="hero-chip mb-5">
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#10b981', display: 'inline-block', animation: 'pulse-dot 2s ease-in-out infinite' }} />
            All Features Available Now
          </div>
        </motion.div>

        <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          style={{ fontFamily: "'Fraunces', serif" }}
          className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight mb-5">
          Comprehensive Mental
          <span className="block" style={{ background: 'linear-gradient(135deg,#0284c7,#0ea5e9,#10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>
            Wellness Tools
          </span>
        </motion.h1>

        <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.2 }}
          className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed">
          Everything you need for better mental health in one secure, beautiful platform.
        </motion.p>

        {/* stat strip */}
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.35 }}
          className="flex flex-wrap justify-center gap-4 mt-10">
          {[['10K+', 'Active Users'], ['4.9 ⭐', 'Rating'], ['6', 'Core Features'], ['24/7', 'Support']].map(([n, l]) => (
            <div key={l} className="stat-chip text-center px-5 py-3">
              <div style={{ fontFamily: "'Fraunces',serif", fontSize: 22, fontWeight: 700, color: '#0c2a3a' }}>{n}</div>
              <div className="text-xs text-slate-400 font-medium mt-0.5">{l}</div>
            </div>
          ))}
        </motion.div>
      </div>

      {/* ── Feature Cards Grid ── */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 pb-28">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-60px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7"
        >
          {features.map((f, idx) => (
            <motion.div key={idx} variants={cardVariants}>
              <TiltCard>
                <div
                  className="feat-card-inner"
                  onClick={() => handleFeatureClick(f.title)}
                  onMouseEnter={() => setHoveredIdx(idx)}
                  onMouseLeave={() => setHoveredIdx(null)}
                  style={{ borderColor: hoveredIdx === idx ? 'rgba(14,165,233,0.28)' : undefined }}
                  role="button"
                  tabIndex={0}
                  onKeyPress={(e) => { if (e.key === 'Enter') handleFeatureClick(f.title); }}
                >
                  {/* top glow blob */}
                  <div className="absolute -top-10 -right-10 w-36 h-36 rounded-full pointer-events-none"
                    style={{ background: f.glow, filter: 'blur(44px)', opacity: hoveredIdx === idx ? 0.7 : 0.35, transition: 'opacity 0.3s' }} />

                  {/* top bar: icon + badge */}
                  <div className="feat-z-layer flex items-start justify-between mb-5">
                    {/* icon */}
                    <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center shadow-lg`}
                      style={{ boxShadow: `0 8px 24px ${f.glow}`, transform: hoveredIdx === idx ? 'scale(1.1) rotate(-4deg)' : 'scale(1)', transition: 'transform 0.3s ease' }}>
                      <f.icon className="w-7 h-7 text-white" strokeWidth={2} />
                    </div>
                    {/* badge */}
                    <span className={`text-xs font-bold px-3 py-1.5 rounded-full border ${f.badge === 'Premium' ? 'badge-premium' : 'badge-free'}`}>
                      {f.badge === 'Free' ? '✓ Free' : '⭐ ' + f.badge}
                    </span>
                  </div>

                  {/* title + desc */}
                  <div className="feat-z-layer mb-6">
                    <h3 className="text-xl font-bold text-slate-900 mb-2 leading-tight">{f.title}</h3>
                    <p className="text-slate-500 text-sm leading-relaxed">{f.desc}</p>
                  </div>

                  {/* stat chip + CTA row */}
                  <div className="feat-z-layer flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <div className={`text-lg font-bold ${f.accent}`} style={{ fontFamily: "'Fraunces',serif" }}>{f.stat}</div>
                      <div className="text-xs text-slate-400 font-medium">{f.statLabel}</div>
                    </div>
                    <button
                      className={`arrow-btn ${f.accent}`}
                      style={{ background: `${f.glow.replace('0.35', '0.08')}`, border: `1px solid ${f.glow.replace('0.35', '0.2')}` }}
                    >
                      Open <ArrowRight size={14} />
                    </button>
                  </div>

                  {/* bottom gradient line */}
                  <div className={`absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r ${f.gradient} opacity-40`} />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>

        {/* ── Bottom CTA banner ── */}
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-16 rounded-3xl overflow-hidden relative"
          style={{ background: 'linear-gradient(135deg,#0369a1 0%,#0284c7 40%,#0891b2 70%,#059669 100%)' }}>
          {/* cross watermark */}
          <div className="absolute right-12 top-1/2 -translate-y-1/2 text-9xl font-black pointer-events-none select-none"
            style={{ color: 'rgba(255,255,255,0.05)', lineHeight: 1 }}>✚</div>
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6 px-10 py-10">
            <div>
              <div className="text-xs font-bold tracking-widest uppercase text-sky-200 mb-2">Get Started Today</div>
              <h3 style={{ fontFamily: "'Fraunces',serif" }} className="text-2xl md:text-3xl font-bold text-white leading-tight">
                Ready to Begin Your<br />Wellness Journey?
              </h3>
              <p className="text-sky-100 text-sm mt-2 max-w-md">Join 10,000+ users improving their mental health with MindfulAI.</p>
            </div>
            <div className="flex gap-3 flex-wrap">
              <button onClick={() => navigate('/dashboard')}
                className="px-7 py-3.5 rounded-xl font-bold text-base bg-white text-sky-700 shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-200">
                Start Free →
              </button>
              <button onClick={() => navigate('/about')}
                className="px-7 py-3.5 rounded-xl font-semibold text-base text-white border border-white/30 backdrop-blur-sm bg-white/10 hover:bg-white/20 transition-all duration-200">
                Learn More
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Features;