import React, { useState, useEffect, useRef } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { motion, useMotionValue, useTransform, AnimatePresence } from 'framer-motion';
import {
  MessageCircle, Activity, Video, Mic, Gamepad2, Shield,
  LayoutDashboard, Settings, LogOut, Bell, Search,
  ChevronRight, Brain, Heart, TrendingUp, Star,
  Menu, X, User, ArrowRight, Sparkles
} from 'lucide-react';
// import DashboardLayout from '../components/DashboardLayout';
import MoodTracker from '../components/MoodTracker';
import ChatInterface from '../components/ChatInterface';
import ProviderList from '../components/ProviderList';
import useAuthStore from '../store/authStore';
import Game from './Game';
import VideoCall from '../components/VideoCall';

/* ── feature definitions ── */
const features = [
  { icon: MessageCircle, gradient: 'from-sky-400 to-cyan-500', glow: 'rgba(14,165,233,0.35)', accent: '#0ea5e9', title: 'AI Chat', desc: '24/7 instant AI support, available anytime you need someone to talk to.', badge: 'Free', stat: '24/7', statLabel: 'Availability', tab: 'chat' },
  { icon: Activity, gradient: 'from-emerald-400 to-teal-500', glow: 'rgba(16,185,129,0.35)', accent: '#10b981', title: 'Mood Tracking', desc: 'Monitor emotional patterns & identify triggers with advanced analytics.', badge: 'Free', stat: '30+', statLabel: 'Metrics', tab: 'mood' },
  { icon: Video, gradient: 'from-blue-400 to-indigo-500', glow: 'rgba(59,130,246,0.35)', accent: '#3b82f6', title: 'Video Therapy', desc: 'Connect with licensed therapists for professional counseling sessions.', badge: 'Free', stat: '500+', statLabel: 'Therapists', tab: 'video' },
  { icon: Mic, gradient: 'from-pink-400 to-rose-500', glow: 'rgba(244,114,182,0.35)', accent: '#f472b6', title: 'Voice Calls', desc: 'Talk directly with mental health professionals via secure voice.', badge: 'Free', stat: 'HD', statLabel: 'Audio Quality', tab: 'video' },
  { icon: Gamepad2, gradient: 'from-violet-400 to-purple-500', glow: 'rgba(139,92,246,0.35)', accent: '#8b5cf6', title: 'Game Content', desc: 'Connect with verified hospitals & psychologists across India. Users only.', badge: 'Free', stat: '50+', statLabel: 'Activities', tab: 'game' },
  { icon: Shield, gradient: 'from-amber-400 to-orange-500', glow: 'rgba(251,191,36,0.35)', accent: '#f59e0b', title: 'Care Connect', desc: 'Connect with verified hospitals & psychologists across India. Users only.', badge: 'Free', stat: '200+', statLabel: 'Hospitals', tab: 'premium-care' },
];

const quickStats = [
  { icon: '💬', label: 'AI Sessions', value: '24', trend: '+3 this week', color: '#0ea5e9' },
  { icon: '😊', label: 'Avg Mood', value: '7.4', trend: '+0.8 vs last week', color: '#10b981' },
  { icon: '🎯', label: 'Streak', value: '12d', trend: 'Personal best!', color: '#8b5cf6' },
  { icon: '⭐', label: 'Sessions', value: '38', trend: 'Total completed', color: '#f59e0b' },
];

/* ── 3D tilt card ── */
function TiltCard({ children, className = '', style: ext }) {
  const x = useMotionValue(0), y = useMotionValue(0);
  const rx = useTransform(y, [-0.5, 0.5], [8, -8]);
  const ry = useTransform(x, [-0.5, 0.5], [-8, 8]);
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    x.set((e.clientX - r.left) / r.width - 0.5);
    y.set((e.clientY - r.top) / r.height - 0.5);
  };
  const leave = () => { x.set(0); y.set(0); };
  return (
    <motion.div style={{ rotateX: rx, rotateY: ry, transformStyle: 'preserve-3d', perspective: 900, ...ext }}
      onMouseMove={move} onMouseLeave={leave} className={className}>
      {children}
    </motion.div>
  );
}

/* ── sidebar nav items ── */
const navItems = [
  { icon: LayoutDashboard, label: 'Overview', tab: 'overview' },
  { icon: MessageCircle, label: 'AI Chat', tab: 'chat' },
  { icon: Activity, label: 'Mood Tracker', tab: 'mood' },
  { icon: Video, label: 'Video Therapy', tab: 'video' },
  { icon: Shield, label: 'Care Connect', tab: 'premium-care' },
  { icon: Shield, label: 'Game Content', tab: 'game' },
];

/* ── tab header meta ── */
const tabMeta = {
  overview: { title: 'Dashboard Overview', sub: 'Welcome back! Here\'s your wellness summary.' },
  chat: { title: 'AI Support Chat', sub: 'Chat with our empathetic AI assistant.' },
  mood: { title: 'Mood Tracker', sub: 'Track your emotional well-being over time.' },
  video: { title: 'Video Counseling', sub: 'Connect with professional counselors.' },
  'premium-care': { title: 'Care Connect', sub: 'Browse verified hospitals & psychologists across India.' },
  settings: { title: 'Settings', sub: 'Manage your account preferences.' },
};

/* ── feature card ── */
function FeatureCard({ f, onOpen, idx }) {
  const [hov, setHov] = useState(false);
  return (
    <motion.div initial={{ opacity: 0, y: 30, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ delay: idx * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
      <TiltCard>
        <div onClick={() => onOpen(f.tab)}
          onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
          style={{ background: 'rgba(255,255,255,0.82)', border: `1px solid ${hov ? 'rgba(14,165,233,0.3)' : 'rgba(14,165,233,0.12)'}`, borderRadius: 22, padding: '26px 24px', cursor: 'pointer', position: 'relative', overflow: 'hidden', backdropFilter: 'blur(18px)', boxShadow: hov ? '0 18px 48px rgba(14,165,233,0.14)' : '0 6px 24px rgba(14,165,233,0.07)', transition: 'box-shadow 0.3s, border-color 0.3s' }}>
          {/* glow */}
          <div style={{ position: 'absolute', width: 120, height: 120, borderRadius: '50%', background: f.glow, top: -30, right: -30, filter: 'blur(40px)', opacity: hov ? 0.7 : 0.35, transition: 'opacity 0.3s', pointerEvents: 'none' }} />
          {/* sheen */}
          <div style={{ position: 'absolute', top: '-60%', left: hov ? '130%' : '-60%', width: '60%', height: '200%', background: 'linear-gradient(105deg,transparent 40%,rgba(255,255,255,0.28) 50%,transparent 60%)', transform: 'skewX(-20deg)', transition: 'left 0.55s ease', pointerEvents: 'none' }} />
          {/* icon + badge */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
            <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${f.gradient} flex items-center justify-center`}
              style={{ boxShadow: `0 6px 18px ${f.glow}`, transform: hov ? 'scale(1.1) rotate(-4deg)' : 'scale(1)', transition: 'transform 0.3s' }}>
              <f.icon size={22} color="#fff" strokeWidth={2} />
            </div>
            <span style={{ fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 100, background: 'linear-gradient(135deg,#dcfce7,#d1fae5)', border: '1px solid rgba(16,185,129,0.25)', color: '#065f46' }}>✓ {f.badge}</span>
          </div>
          <div style={{ fontWeight: 700, fontSize: 16, color: '#0c2a3a', marginBottom: 6 }}>{f.title}</div>
          <div style={{ fontSize: 13, color: '#64748b', lineHeight: 1.6, marginBottom: 16 }}>{f.desc}</div>
          {/* bottom */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: 5 }}>
              <span style={{ fontFamily: "'Fraunces',serif", fontSize: 18, fontWeight: 700, color: f.accent }}>{f.stat}</span>
              <span style={{ fontSize: 11, color: '#94a3b8', fontWeight: 500 }}>{f.statLabel}</span>
            </div>
            <button style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '6px 12px', borderRadius: 9, border: `1px solid ${f.glow.replace('0.35', '0.2')}`, background: f.glow.replace('0.35', '0.07'), color: f.accent, fontWeight: 600, fontSize: 12, cursor: 'pointer', transition: 'all 0.2s' }}>
              Open <ArrowRight size={12} />
            </button>
          </div>
          <div style={{ marginTop: 14, height: 2, borderRadius: 2, background: `linear-gradient(90deg,${f.glow.replace('0.35','0.8')},transparent)` }} />
        </div>
      </TiltCard>
    </motion.div>
  );
}

/* ════════════════ MAIN DASHBOARD ════════════════ */
const Dashboard = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  function getTab() { return new URLSearchParams(location.search).get('tab') || 'overview'; }
  const [activeTab, setActiveTab] = useState(getTab());
  useEffect(() => { setActiveTab(getTab()); }, [location.search]);

  const handleTab = (tab) => {
    setActiveTab(tab);
    navigate({ pathname: location.pathname, search: `?tab=${tab}` });
    setMobileOpen(false);
  };

  const isPremium = user?.subscriptionTier === 'premium';
  const meta = tabMeta[activeTab] || tabMeta.overview;

  const SidebarContent = () => (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      {/* logo */}
      <div style={{ padding: '24px 20px 20px', borderBottom: '1px solid rgba(14,165,233,0.1)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 38, height: 38, borderRadius: 11, background: 'linear-gradient(135deg,#0284c7,#0ea5e9 60%,#10b981)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px rgba(2,132,199,0.35)', flexShrink: 0 }}>
            <Brain size={20} color="#fff" strokeWidth={2.2} />
          </div>
          {sidebarOpen && <span style={{ fontFamily: "'Fraunces',serif", fontSize: 18, fontWeight: 700, background: 'linear-gradient(135deg,#0284c7,#0ea5e9,#10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>MindfulAI</span>}
        </div>
      </div>

      {/* user pill */}
      {sidebarOpen && (
        <div style={{ margin: '16px 14px', padding: '12px 14px', borderRadius: 14, background: 'linear-gradient(135deg,rgba(224,242,254,0.7),rgba(220,252,231,0.5))', border: '1px solid rgba(14,165,233,0.14)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg,#0284c7,#10b981)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 14, flexShrink: 0 }}>
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
            <div style={{ overflow: 'hidden' }}>
              <div style={{ fontSize: 13, fontWeight: 700, color: '#0c2a3a', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{user?.name || 'User'}</div>
              <div style={{ fontSize: 10, color: '#10b981', fontWeight: 600 }}>{isPremium ? '⭐ Premium' : '🩺 Free Plan'}</div>
            </div>
          </div>
        </div>
      )}

      {/* nav */}
      <nav style={{ flex: 1, padding: '8px 10px', overflowY: 'auto' }}>
        {navItems.map((item) => {
          const active = activeTab === item.tab;
          return (
            <button key={item.tab} onClick={() => handleTab(item.tab)}
              style={{ display: 'flex', alignItems: 'center', gap: 12, width: '100%', padding: sidebarOpen ? '11px 14px' : '11px', borderRadius: 12, border: 'none', cursor: 'pointer', marginBottom: 3, fontFamily: "'DM Sans',sans-serif", justifyContent: sidebarOpen ? 'flex-start' : 'center', background: active ? 'linear-gradient(135deg,rgba(2,132,199,0.12),rgba(16,185,129,0.08))' : 'transparent', borderLeft: active ? '3px solid #0284c7' : '3px solid transparent', color: active ? '#0284c7' : '#475569', fontWeight: active ? 700 : 500, fontSize: 14, transition: 'all 0.2s' }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'rgba(14,165,233,0.05)'; }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; }}>
              <item.icon size={18} strokeWidth={active ? 2.4 : 2} style={{ flexShrink: 0 }} />
              {sidebarOpen && <span>{item.label}</span>}
            </button>
          );
        })}
      </nav>
    </div>
  );

  return (
    <div style={{ display: 'flex', minHeight: '100vh', fontFamily: "'DM Sans',sans-serif", background: 'linear-gradient(160deg,#f0f9ff 0%,#e0f2fe 35%,#f0fdf4 70%,#f8fafc 100%)', position: 'relative', overflow: 'hidden' }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fraunces:wght@700&display=swap');
        *{box-sizing:border-box;}
        @keyframes pulseDot{0%,100%{opacity:1}50%{opacity:0.35}}
        @keyframes orbA{0%,100%{transform:translateY(0)}50%{transform:translateY(-20px)}}
        ::-webkit-scrollbar{width:4px;height:4px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:rgba(14,165,233,0.3);border-radius:3px}
        .glass-card{background:rgba(255,255,255,0.78);border:1px solid rgba(14,165,233,0.13);border-radius:20px;backdrop-filter:blur(20px);box-shadow:0 6px 24px rgba(14,165,233,0.07),inset 0 1px 0 rgba(255,255,255,0.9);}
        .grad-text{background:linear-gradient(135deg,#0284c7,#0ea5e9,#10b981);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
        .eyebrow{font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#0ea5e9;margin-bottom:8px;}
      `}</style>

      {/* grid texture */}
      <div style={{ position: 'fixed', inset: 0, backgroundImage: 'linear-gradient(rgba(14,165,233,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(14,165,233,0.03) 1px,transparent 1px)', backgroundSize: '52px 52px', pointerEvents: 'none', zIndex: 0 }} />
      {/* orb */}
      <div style={{ position: 'fixed', top: -100, left: -100, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle,rgba(14,165,233,0.12),transparent 70%)', filter: 'blur(70px)', pointerEvents: 'none', zIndex: 0, animation: 'orbA 12s ease-in-out infinite' }} />

      {/* ── DESKTOP SIDEBAR ── */}
      <aside style={{ width: sidebarOpen ? 240 : 68, flexShrink: 0, background: 'rgba(248,252,255,0.92)', borderRight: '1px solid rgba(14,165,233,0.1)', backdropFilter: 'blur(20px)', transition: 'width 0.3s ease', position: 'sticky', top: 0, height: '100vh', zIndex: 50, display: 'flex', flexDirection: 'column' }}>
        <button onClick={() => setSidebarOpen(v => !v)}
          style={{ position: 'absolute', top: 20, right: -12, width: 24, height: 24, borderRadius: '50%', background: 'linear-gradient(135deg,#0284c7,#10b981)', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(2,132,199,0.3)', zIndex: 10 }}>
          <ChevronRight size={12} color="#fff" style={{ transform: sidebarOpen ? 'rotate(180deg)' : 'none', transition: 'transform 0.3s' }} />
        </button>
        <SidebarContent />
      </aside>

      {/* ── MOBILE OVERLAY SIDEBAR ── */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.3)', zIndex: 100, backdropFilter: 'blur(4px)' }}
              onClick={() => setMobileOpen(false)} />
            <motion.aside initial={{ x: -260 }} animate={{ x: 0 }} exit={{ x: -260 }} transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              style={{ position: 'fixed', left: 0, top: 0, bottom: 0, width: 260, background: 'rgba(248,252,255,0.97)', borderRight: '1px solid rgba(14,165,233,0.12)', backdropFilter: 'blur(20px)', zIndex: 110, overflowY: 'auto' }}>
              <button onClick={() => setMobileOpen(false)}
                style={{ position: 'absolute', top: 14, right: 14, background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}>
                <X size={20} />
              </button>
              <SidebarContent />
            </motion.aside>
          </>
        )}
      </AnimatePresence>

      {/* ── MAIN ── */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', minWidth: 0, position: 'relative', zIndex: 1 }}>

        {/* topbar */}
        <header style={{ height: 64, background: 'rgba(248,252,255,0.88)', borderBottom: '1px solid rgba(14,165,233,0.1)', backdropFilter: 'blur(18px)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 28px', position: 'sticky', top: 0, zIndex: 40 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <button onClick={() => setMobileOpen(true)} style={{ display: 'none', background: 'none', border: 'none', cursor: 'pointer', color: '#475569', padding: 4 }} id="mob-menu-btn">
              <Menu size={22} />
            </button>
            <div>
              <h1 style={{ fontFamily: "'Fraunces',serif", fontSize: 20, fontWeight: 700, color: '#0c2a3a', lineHeight: 1.2 }}>{meta.title}</h1>
              <p style={{ fontSize: 12, color: '#94a3b8', marginTop: 1 }}>{meta.sub}</p>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            {/* search */}
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, padding: '8px 14px', borderRadius: 11, background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(14,165,233,0.14)', fontSize: 13, color: '#94a3b8' }}>
              <Search size={14} /><span style={{ display: 'none' }}>Search…</span>
            </div>
            {/* bell */}
            <button style={{ width: 36, height: 36, borderRadius: 10, background: 'rgba(255,255,255,0.7)', border: '1px solid rgba(14,165,233,0.14)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', position: 'relative' }}>
              <Bell size={16} color="#475569" />
              <span style={{ position: 'absolute', top: 7, right: 7, width: 7, height: 7, borderRadius: '50%', background: '#10b981', border: '1.5px solid white', animation: 'pulseDot 2s ease-in-out infinite' }} />
            </button>
            {/* avatar */}
            <div style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg,#0284c7,#10b981)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#fff', fontWeight: 700, fontSize: 14, cursor: 'pointer', boxShadow: '0 2px 8px rgba(2,132,199,0.25)' }}>
              {user?.name?.charAt(0)?.toUpperCase() || 'U'}
            </div>
          </div>
          <style>{`@media(max-width:640px){#mob-menu-btn{display:flex!important;}}`}</style>
        </header>

        {/* content */}
        <main style={{ flex: 1, padding: '28px 28px 40px', overflowY: 'auto' }}>
          <AnimatePresence mode="wait">
            <motion.div key={activeTab} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}>

              {/* ══ OVERVIEW ══ */}
              {activeTab === 'overview' && (
                <div>
                  {/* greeting */}
                  <div style={{ marginBottom: 28 }}>
                    <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(2,132,199,0.08)', border: '1px solid rgba(2,132,199,0.18)', padding: '6px 16px', borderRadius: 100, fontSize: 12, fontWeight: 600, color: '#0369a1', marginBottom: 12 }}>
                      <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981', display: 'inline-block', animation: 'pulseDot 2s ease-in-out infinite' }} />
                      AI Support is active 24/7
                    </div>
                    <h2 style={{ fontFamily: "'Fraunces',serif", fontSize: 28, fontWeight: 700, color: '#0c2a3a', marginBottom: 6 }}>
                      Good day, {user?.name?.split(' ')[0] || 'there'} 👋
                    </h2>
                    <p style={{ fontSize: 15, color: '#64748b' }}>Here's your wellness snapshot for today.</p>
                  </div>

                  {/* quick stats */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(180px,1fr))', gap: 16, marginBottom: 32 }}>
                    {quickStats.map((s, i) => (
                      <motion.div key={i} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.08, duration: 0.5 }}>
                        <TiltCard>
                          <div className="glass-card" style={{ padding: '20px 22px', position: 'relative', overflow: 'hidden' }}>
                            <div style={{ position: 'absolute', top: -20, right: -20, width: 80, height: 80, borderRadius: '50%', background: `${s.color}22`, filter: 'blur(24px)', pointerEvents: 'none' }} />
                            <div style={{ fontSize: 24, marginBottom: 8 }}>{s.icon}</div>
                            <div style={{ fontFamily: "'Fraunces',serif", fontSize: 26, fontWeight: 700, color: '#0c2a3a', lineHeight: 1 }}>{s.value}</div>
                            <div style={{ fontSize: 12, color: '#64748b', fontWeight: 600, margin: '4px 0 6px' }}>{s.label}</div>
                            <div style={{ fontSize: 11, color: s.color, fontWeight: 600 }}>{s.trend}</div>
                            <div style={{ marginTop: 14, height: 2, borderRadius: 2, background: `linear-gradient(90deg,${s.color},transparent)` }} />
                          </div>
                        </TiltCard>
                      </motion.div>
                    ))}
                  </div>

                  {/* features heading */}
                  <div style={{ marginBottom: 20 }}>
                    <div className="eyebrow">Your Tools</div>
                    <h3 style={{ fontFamily: "'Fraunces',serif", fontSize: 22, fontWeight: 700, color: '#0c2a3a' }}>
                      All <span className="grad-text">Features</span>
                    </h3>
                  </div>

                  {/* features grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(260px,1fr))', gap: 18 }}>
                    {features.map((f, i) => <FeatureCard key={i} f={f} idx={i} onOpen={handleTab} />)}
                  </div>

                  {/* wellness tip card */}
                  <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5, duration: 0.5 }} style={{ marginTop: 28 }}>
                    <div style={{ background: 'linear-gradient(135deg,#0369a1 0%,#0284c7 40%,#0891b2 70%,#059669 100%)', borderRadius: 22, padding: '24px 28px', position: 'relative', overflow: 'hidden' }}>
                      <div style={{ position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)', fontSize: 80, color: 'rgba(255,255,255,0.06)', fontWeight: 900, lineHeight: 1, pointerEvents: 'none' }}>✚</div>
                      <div style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}>
                        <div>
                          <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(186,230,253,0.9)', marginBottom: 6 }}>Daily Tip</div>
                          <h4 style={{ fontFamily: "'Fraunces',serif", fontSize: 18, fontWeight: 700, color: '#fff', marginBottom: 6 }}>Take 5 minutes for mindfulness</h4>
                          <p style={{ color: 'rgba(186,230,253,0.85)', fontSize: 13 }}>Even a brief pause can meaningfully reduce anxiety and improve focus.</p>
                        </div>
                        <button onClick={() => handleTab('chat')}
                          style={{ padding: '11px 22px', borderRadius: 12, background: 'rgba(255,255,255,0.15)', color: '#fff', fontWeight: 700, fontSize: 14, border: '1.5px solid rgba(255,255,255,0.25)', cursor: 'pointer', backdropFilter: 'blur(10px)', whiteSpace: 'nowrap', transition: 'all 0.2s', fontFamily: "'DM Sans',sans-serif" }}
                          onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.25)'}
                          onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.15)'}>
                          Chat Now →
                        </button>
                      </div>
                    </div>
                  </motion.div>
                </div>
              )}

              {/* ══ CHAT ══ */}
              {activeTab === 'chat' && <ChatInterface />}

              {/* ══ MOOD ══ */}
              {activeTab === 'mood' && <MoodTracker />}

              {activeTab === 'game' && <Game/>}

              {activeTab === 'video' && <VideoCall/>}

              {/* ══ VIDEO ══ */}
              {/* {activeTab === 'video' && (
                <TiltCard>
                  <div className="glass-card" style={{ padding: 48, textAlign: 'center', maxWidth: 520, margin: '40px auto' }}>
                    <div style={{ width: 72, height: 72, borderRadius: 22, background: 'linear-gradient(135deg,#3b82f6,#6366f1)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', boxShadow: '0 8px 24px rgba(59,130,246,0.35)' }}>
                      <Video size={32} color="#fff" strokeWidth={2} />
                    </div>
                    <h3 style={{ fontFamily: "'Fraunces',serif", fontSize: 24, fontWeight: 700, color: '#0c2a3a', marginBottom: 10 }}>Video Sessions Coming Soon</h3>
                    <p style={{ color: '#64748b', fontSize: 15, lineHeight: 1.7, marginBottom: 24 }}>We're onboarding licensed therapists to provide you with the best care. Check back soon!</p>
                    <button onClick={() => handleTab('chat')}
                      style={{ padding: '12px 28px', borderRadius: 13, background: 'linear-gradient(135deg,#0284c7,#0ea5e9 60%,#38bdf8)', color: '#fff', fontWeight: 700, fontSize: 15, border: 'none', cursor: 'pointer', boxShadow: '0 4px 18px rgba(2,132,199,0.38)', fontFamily: "'DM Sans',sans-serif" }}>
                      Chat with AI Instead →
                    </button>
                  </div>
                </TiltCard>
              )} */}

              {/* ══ PREMIUM CARE ══ */}
              {activeTab === 'premium-care' && (
                <div>
                  <div className="glass-card" style={{ padding: '20px 24px', marginBottom: 20, display: 'flex', alignItems: 'center', gap: 14 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 13, background: 'linear-gradient(135deg,#f59e0b,#f97316)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: '0 4px 14px rgba(245,158,11,0.35)' }}>
                      <Shield size={22} color="#fff" strokeWidth={2} />
                    </div>
                    <div>
                      <div style={{ fontWeight: 700, fontSize: 16, color: '#0c2a3a' }}>Verified Hospitals & Psychologists</div>
                      <div style={{ fontSize: 13, color: '#64748b' }}>All providers are vetted for trust, transparency, and professional support.</div>
                    </div>
                  </div>
                  <div className="glass-card" style={{ padding: 24 }}>
                    <ProviderList state="" city="" specialty="" isPremium={isPremium} />
                  </div>
                </div>
              )}

            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;