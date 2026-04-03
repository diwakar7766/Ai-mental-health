import React, { useState, useEffect } from 'react';
import axios from 'axios';
import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, RadarChart, Radar,
  PolarGrid, PolarAngleAxis
} from 'recharts';
import { Smile, Frown, Meh, Save, Loader2, TrendingUp, Calendar, Heart, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

/* ── mood config ── */
const MOODS = [
  { value: 'Happy',   emoji: '😊', label: 'Happy',   score: 5, accent: '#059669', bg: 'rgba(16,185,129,0.1)',  border: 'rgba(16,185,129,0.3)',  glow: 'rgba(16,185,129,0.25)' },
  { value: 'Calm',    emoji: '😌', label: 'Calm',    score: 4, accent: '#0284c7', bg: 'rgba(14,165,233,0.1)',  border: 'rgba(14,165,233,0.3)',  glow: 'rgba(14,165,233,0.25)' },
  { value: 'Neutral', emoji: '😐', label: 'Neutral', score: 3, accent: '#6366f1', bg: 'rgba(99,102,241,0.1)',  border: 'rgba(99,102,241,0.3)',  glow: 'rgba(99,102,241,0.25)' },
  { value: 'Anxious', emoji: '😰', label: 'Anxious', score: 2, accent: '#d97706', bg: 'rgba(217,119,6,0.1)',   border: 'rgba(217,119,6,0.3)',   glow: 'rgba(217,119,6,0.25)'  },
  { value: 'Sad',     emoji: '😢', label: 'Sad',     score: 1, accent: '#7c3aed', bg: 'rgba(124,58,237,0.1)',  border: 'rgba(124,58,237,0.3)',  glow: 'rgba(124,58,237,0.25)' },
  { value: 'Angry',   emoji: '😤', label: 'Angry',   score: 1, accent: '#dc2626', bg: 'rgba(220,38,38,0.1)',   border: 'rgba(220,38,38,0.3)',   glow: 'rgba(220,38,38,0.25)'  },
];

const getMood = (val) => MOODS.find(m => m.value === val) || MOODS[2];

/* ── custom tooltip ── */
function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null;
  const score = payload[0]?.value;
  const mood = MOODS.find(m => m.score === score) || MOODS[2];
  return (
    <div style={{ background: 'rgba(248,252,255,0.97)', border: '1px solid rgba(14,165,233,0.15)', borderRadius: 14, padding: '10px 16px', boxShadow: '0 8px 24px rgba(14,165,233,0.12)', backdropFilter: 'blur(16px)', minWidth: 120 }}>
      <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 600, marginBottom: 4 }}>{label}</div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
        <span style={{ fontSize: 20 }}>{mood.emoji}</span>
        <span style={{ fontSize: 14, fontWeight: 700, color: mood.accent }}>{mood.value}</span>
      </div>
    </div>
  );
}

/* ── tilt card ── */
function TiltCard({ children, style: ext = {}, className = '' }) {
  const [t, setT] = useState({ rx: 0, ry: 0, h: false });
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setT({ rx: -(((e.clientY - r.top) / r.height) - 0.5) * 7, ry: (((e.clientX - r.left) / r.width) - 0.5) * 7, h: true });
  };
  const leave = () => setT({ rx: 0, ry: 0, h: false });
  return (
    <div onMouseMove={move} onMouseLeave={leave} className={className}
      style={{ transform: `perspective(900px) rotateX(${t.rx}deg) rotateY(${t.ry}deg) scale3d(${t.h ? 1.015 : 1},${t.h ? 1.015 : 1},1)`, transition: 'transform 0.15s ease', transformStyle: 'preserve-3d', ...ext }}>
      {children}
    </div>
  );
}

/* ══════════════ MAIN ══════════════ */
const MoodTracker = () => {
  const [moods, setMoods]               = useState([]);
  const [loading, setLoading]           = useState(true);
  const [selectedMood, setSelectedMood] = useState('');
  const [note, setNote]                 = useState('');
  const [submitting, setSubmitting]     = useState(false);
  const [justLogged, setJustLogged]     = useState(false);
  const [noteFocused, setNoteFocused]   = useState(false);
  const [activeTab, setActiveTab]       = useState('trend'); // 'trend' | 'radar'

  useEffect(() => { fetchMoods(); }, []);

  const fetchMoods = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('http://localhost:5000/api/moods', { headers: { 'x-auth-token': token } });
      setMoods(res.data);
    } catch (err) { console.error(err); }
    finally { setLoading(false); }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!selectedMood) return;
    setSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/moods', { mood: selectedMood, note }, { headers: { 'x-auth-token': token } });
      setNote(''); setSelectedMood(''); setJustLogged(true);
      setTimeout(() => setJustLogged(false), 2500);
      fetchMoods();
    } catch (err) { console.error(err); }
    finally { setSubmitting(false); }
  };

  /* chart data */
  const chartData = moods.slice().reverse().slice(-14).map(m => ({
    date: new Date(m.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    value: getMood(m.mood).score,
    mood: m.mood,
  }));

  /* radar data */
  const radarData = MOODS.map(m => ({
    mood: m.label,
    count: moods.filter(e => e.mood === m.value).length,
  }));

  /* stats */
  const avgScore = moods.length ? (moods.reduce((s, m) => s + getMood(m.mood).score, 0) / moods.length).toFixed(1) : '—';
  const streak = (() => {
    if (!moods.length) return 0;
    let s = 1; const today = new Date().toDateString();
    const dates = [...new Set(moods.map(m => new Date(m.createdAt).toDateString()))];
    if (dates[0] !== today) return 0;
    for (let i = 1; i < dates.length; i++) {
      const d1 = new Date(dates[i - 1]), d2 = new Date(dates[i]);
      if ((d1 - d2) / 86400000 <= 1.5) s++; else break;
    }
    return s;
  })();
  const topMood = moods.length ? MOODS.reduce((a, b) => moods.filter(m => m.mood === a.value).length >= moods.filter(m => m.mood === b.value).length ? a : b) : null;

  return (
    <div style={{ fontFamily: "'DM Sans',sans-serif" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fraunces:wght@700&display=swap');
        *{box-sizing:border-box;}
        @keyframes pulseDot{0%,100%{opacity:1}50%{opacity:0.35}}
        @keyframes checkPop{0%{transform:scale(0) rotate(-15deg)}70%{transform:scale(1.2) rotate(3deg)}100%{transform:scale(1) rotate(0)}}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:rgba(14,165,233,0.25);border-radius:3px}
        .glass{background:rgba(255,255,255,0.80);border:1px solid rgba(14,165,233,0.13);border-radius:22px;backdrop-filter:blur(20px);box-shadow:0 6px 28px rgba(14,165,233,0.07),inset 0 1px 0 rgba(255,255,255,0.95);}
        .grad-text{background:linear-gradient(135deg,#0284c7,#0ea5e9,#10b981);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
      `}</style>

      {/* ── section header ── */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}
        style={{ marginBottom: 24 }}>
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(2,132,199,0.08)', border: '1px solid rgba(2,132,199,0.18)', padding: '5px 14px', borderRadius: 100, fontSize: 12, fontWeight: 600, color: '#0369a1', marginBottom: 10 }}>
          <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981', display: 'inline-block', animation: 'pulseDot 2s ease-in-out infinite' }} />
          Emotional Wellness Tracker
        </div>
        <h2 style={{ fontFamily: "'Fraunces',serif", fontSize: 26, fontWeight: 700, color: '#0c2a3a', marginBottom: 4 }}>
          How are you <span className="grad-text">feeling today?</span>
        </h2>
        <p style={{ fontSize: 14, color: '#64748b' }}>Log your mood and track your emotional patterns over time.</p>
      </motion.div>

      {/* ── stat chips ── */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.5 }}
        style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginBottom: 24 }}>
        {[
          { icon: '📊', label: 'Total Entries', val: moods.length, color: '#0284c7' },
          { icon: '⭐', label: 'Avg Score', val: avgScore, color: '#d97706' },
          { icon: '🔥', label: 'Day Streak', val: `${streak}d`, color: '#059669' },
          { icon: topMood?.emoji || '😊', label: 'Top Mood', val: topMood?.value || '—', color: topMood?.accent || '#94a3b8' },
        ].map((s, i) => (
          <TiltCard key={i}>
            <div className="glass" style={{ padding: '14px 18px', display: 'flex', alignItems: 'center', gap: 12, minWidth: 130, position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: -16, right: -16, width: 60, height: 60, borderRadius: '50%', background: `${s.color}18`, filter: 'blur(18px)', pointerEvents: 'none' }} />
              <span style={{ fontSize: 22 }}>{s.icon}</span>
              <div>
                <div style={{ fontFamily: "'Fraunces',serif", fontSize: 20, fontWeight: 700, color: s.color, lineHeight: 1 }}>{s.val}</div>
                <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600, marginTop: 2 }}>{s.label}</div>
              </div>
            </div>
          </TiltCard>
        ))}
      </motion.div>

      {/* ── main grid ── */}
      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0,1fr) minmax(0,2fr)', gap: 20, marginBottom: 20 }}>

        {/* ── LOG CARD ── */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.55 }}>
          <TiltCard style={{ height: '100%' }}>
            <div className="glass" style={{ padding: '26px 24px', height: '100%', position: 'relative', overflow: 'hidden' }}>
              <div style={{ position: 'absolute', top: -30, right: -30, width: 120, height: 120, borderRadius: '50%', background: 'radial-gradient(circle,rgba(14,165,233,0.12),transparent 70%)', filter: 'blur(28px)', pointerEvents: 'none' }} />

              <div style={{ fontFamily: "'Fraunces',serif", fontSize: 18, fontWeight: 700, color: '#0c2a3a', marginBottom: 18 }}>Log Your Mood</div>

              <AnimatePresence mode="wait">
                {justLogged ? (
                  <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                    style={{ textAlign: 'center', padding: '28px 0' }}>
                    <div style={{ width: 56, height: 56, borderRadius: '50%', background: 'linear-gradient(135deg,#0284c7,#10b981)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 12px', boxShadow: '0 6px 20px rgba(2,132,199,0.35)', animation: 'checkPop 0.5s ease' }}>
                      <span style={{ fontSize: 24 }}>✓</span>
                    </div>
                    <div style={{ fontFamily: "'Fraunces',serif", fontSize: 17, fontWeight: 700, color: '#0c2a3a', marginBottom: 4 }}>Mood Logged!</div>
                    <div style={{ fontSize: 13, color: '#64748b' }}>Keep tracking for better insights</div>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
                    {/* mood grid */}
                    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 8 }}>
                      {MOODS.map(m => (
                        <motion.button key={m.value} type="button" onClick={() => setSelectedMood(m.value)}
                          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}
                          style={{ padding: '12px 6px', borderRadius: 14, border: `1.5px solid ${selectedMood === m.value ? m.border : 'rgba(14,165,233,0.1)'}`, background: selectedMood === m.value ? m.bg : 'rgba(255,255,255,0.7)', cursor: 'pointer', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5, transition: 'all 0.2s', boxShadow: selectedMood === m.value ? `0 4px 14px ${m.glow}` : 'none', backdropFilter: 'blur(10px)' }}>
                          <span style={{ fontSize: 24, filter: selectedMood === m.value ? `drop-shadow(0 0 6px ${m.glow})` : 'none', transition: 'filter 0.2s' }}>{m.emoji}</span>
                          <span style={{ fontSize: 11, fontWeight: 700, color: selectedMood === m.value ? m.accent : '#94a3b8', transition: 'color 0.2s' }}>{m.label}</span>
                        </motion.button>
                      ))}
                    </div>

                    {/* note */}
                    <div>
                      <label style={{ fontSize: 11, fontWeight: 700, color: '#0369a1', letterSpacing: 0.5, display: 'block', marginBottom: 6 }}>Note (optional)</label>
                      <textarea value={note} onChange={e => setNote(e.target.value)} placeholder="What's on your mind today?" rows={3}
                        onFocus={() => setNoteFocused(true)} onBlur={() => setNoteFocused(false)}
                        style={{ width: '100%', padding: '11px 14px', borderRadius: 13, fontSize: 13, resize: 'none', background: noteFocused ? 'rgba(255,255,255,0.96)' : 'rgba(255,255,255,0.76)', border: `1.5px solid ${noteFocused ? 'rgba(2,132,199,0.4)' : 'rgba(14,165,233,0.15)'}`, color: '#0c2a3a', outline: 'none', fontFamily: "'DM Sans',sans-serif", boxShadow: noteFocused ? '0 0 0 3px rgba(2,132,199,0.08)' : 'none', transition: 'all 0.2s' }} />
                    </div>

                    {/* submit */}
                    <button type="submit" disabled={submitting || !selectedMood}
                      style={{ width: '100%', padding: '13px', borderRadius: 13, background: selectedMood ? 'linear-gradient(135deg,#0284c7,#0ea5e9 60%,#38bdf8)' : 'rgba(148,163,184,0.2)', color: selectedMood ? '#fff' : '#94a3b8', fontWeight: 700, fontSize: 15, border: 'none', cursor: selectedMood && !submitting ? 'pointer' : 'not-allowed', boxShadow: selectedMood ? '0 4px 18px rgba(2,132,199,0.35)' : 'none', transition: 'all 0.25s', fontFamily: "'DM Sans',sans-serif", display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
                      {submitting
                        ? <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: 'spin 0.8s linear infinite' }}><style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" /></svg>
                        : <><Save size={16} />Log Mood</>
                      }
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </TiltCard>
        </motion.div>

        {/* ── CHART CARD ── */}
        <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.55 }}>
          <TiltCard style={{ height: '100%' }}>
            <div className="glass" style={{ padding: '26px 24px', height: '100%' }}>
              {/* tab switcher */}
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <div style={{ fontFamily: "'Fraunces',serif", fontSize: 18, fontWeight: 700, color: '#0c2a3a' }}>Mood Analytics</div>
                <div style={{ display: 'flex', gap: 6, background: 'rgba(14,165,233,0.07)', borderRadius: 10, padding: 3 }}>
                  {[{ k: 'trend', label: '📈 Trend' }, { k: 'radar', label: '🎯 Radar' }].map(tab => (
                    <button key={tab.k} onClick={() => setActiveTab(tab.k)}
                      style={{ padding: '6px 14px', borderRadius: 8, fontSize: 12, fontWeight: 700, border: 'none', cursor: 'pointer', background: activeTab === tab.k ? 'linear-gradient(135deg,#0284c7,#0ea5e9)' : 'transparent', color: activeTab === tab.k ? '#fff' : '#64748b', transition: 'all 0.2s', fontFamily: "'DM Sans',sans-serif" }}>
                      {tab.label}
                    </button>
                  ))}
                </div>
              </div>

              {loading ? (
                <div style={{ height: 260, display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#94a3b8', fontSize: 14 }}>
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: 'spin 0.8s linear infinite', marginRight: 8 }}><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" /></svg>
                  Loading chart…
                </div>
              ) : chartData.length === 0 ? (
                <div style={{ height: 260, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                  <span style={{ fontSize: 40 }}>📊</span>
                  <div style={{ fontSize: 14, fontWeight: 600, color: '#0c2a3a' }}>No data yet</div>
                  <div style={{ fontSize: 13, color: '#94a3b8' }}>Log your first mood to see trends</div>
                </div>
              ) : (
                <AnimatePresence mode="wait">
                  <motion.div key={activeTab} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}
                    style={{ height: 260 }}>
                    {activeTab === 'trend' ? (
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                          <defs>
                            <linearGradient id="moodGrad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.25} />
                              <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="rgba(14,165,233,0.08)" />
                          <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: "'DM Sans',sans-serif" }} />
                          <YAxis hide domain={[0, 6]} />
                          <Tooltip content={<CustomTooltip />} />
                          <Area type="monotone" dataKey="value" stroke="url(#strokeGrad)" strokeWidth={3} fillOpacity={1} fill="url(#moodGrad)" dot={{ r: 5, fill: '#0284c7', strokeWidth: 2, stroke: '#fff' }} activeDot={{ r: 7, fill: '#0ea5e9', stroke: '#fff', strokeWidth: 2 }} />
                          <defs>
                            <linearGradient id="strokeGrad" x1="0" y1="0" x2="1" y2="0">
                              <stop offset="0%" stopColor="#0284c7" />
                              <stop offset="100%" stopColor="#10b981" />
                            </linearGradient>
                          </defs>
                        </AreaChart>
                      </ResponsiveContainer>
                    ) : (
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart data={radarData} margin={{ top: 10, right: 20, left: 20, bottom: 10 }}>
                          <PolarGrid stroke="rgba(14,165,233,0.12)" />
                          <PolarAngleAxis dataKey="mood" tick={{ fill: '#64748b', fontSize: 11, fontFamily: "'DM Sans',sans-serif", fontWeight: 600 }} />
                          <Radar name="Frequency" dataKey="count" stroke="#0ea5e9" fill="#0ea5e9" fillOpacity={0.15} strokeWidth={2} dot={{ r: 4, fill: '#0284c7' }} />
                        </RadarChart>
                      </ResponsiveContainer>
                    )}
                  </motion.div>
                </AnimatePresence>
              )}

              {/* mood legend */}
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginTop: 14, paddingTop: 14, borderTop: '1px solid rgba(14,165,233,0.08)' }}>
                {MOODS.map(m => (
                  <div key={m.value} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                    <span style={{ fontSize: 13 }}>{m.emoji}</span>
                    <span style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600 }}>{m.value}</span>
                    <span style={{ fontSize: 11, fontWeight: 700, color: m.accent }}>({moods.filter(e => e.mood === m.value).length})</span>
                  </div>
                ))}
              </div>
            </div>
          </TiltCard>
        </motion.div>
      </div>

      {/* ── HISTORY LIST ── */}
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.55 }}>
        <TiltCard>
          <div className="glass" style={{ padding: '24px' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 18 }}>
              <div style={{ fontFamily: "'Fraunces',serif", fontSize: 18, fontWeight: 700, color: '#0c2a3a' }}>Recent Entries</div>
              <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 600 }}>{moods.length} total</div>
            </div>

            {loading ? (
              <div style={{ textAlign: 'center', padding: '28px 0', color: '#94a3b8', fontSize: 14 }}>Loading entries…</div>
            ) : moods.length === 0 ? (
              <div style={{ textAlign: 'center', padding: '28px 0' }}>
                <span style={{ fontSize: 36, display: 'block', marginBottom: 10 }}>📝</span>
                <div style={{ fontSize: 14, fontWeight: 600, color: '#0c2a3a', marginBottom: 4 }}>No entries yet</div>
                <div style={{ fontSize: 13, color: '#94a3b8' }}>Start logging your mood above!</div>
              </div>
            ) : (
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10, maxHeight: 340, overflowY: 'auto', paddingRight: 4 }}>
                <AnimatePresence>
                  {moods.slice(0, 10).map((m, i) => {
                    const cfg = getMood(m.mood);
                    return (
                      <motion.div key={m._id} initial={{ opacity: 0, x: -16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: i * 0.04, duration: 0.35 }}
                        style={{ display: 'flex', alignItems: 'flex-start', gap: 14, padding: '14px 16px', borderRadius: 16, background: 'rgba(255,255,255,0.65)', border: `1px solid ${cfg.border}`, backdropFilter: 'blur(10px)', transition: 'box-shadow 0.2s' }}
                        onMouseEnter={e => e.currentTarget.style.boxShadow = `0 4px 16px ${cfg.glow}`}
                        onMouseLeave={e => e.currentTarget.style.boxShadow = 'none'}>
                        {/* emoji badge */}
                        <div style={{ width: 42, height: 42, borderRadius: 13, background: cfg.bg, border: `1.5px solid ${cfg.border}`, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 20, flexShrink: 0, boxShadow: `0 3px 10px ${cfg.glow}` }}>
                          {cfg.emoji}
                        </div>
                        {/* content */}
                        <div style={{ flex: 1, minWidth: 0 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginBottom: m.note ? 4 : 0 }}>
                            <span style={{ fontSize: 14, fontWeight: 700, color: cfg.accent }}>{m.mood}</span>
                            <span style={{ fontSize: 11, color: '#94a3b8', fontWeight: 500 }}>
                              {new Date(m.createdAt).toLocaleString(undefined, { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                            </span>
                          </div>
                          {m.note && <p style={{ fontSize: 13, color: '#475569', margin: 0, lineHeight: 1.55, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{m.note}</p>}
                        </div>
                        {/* score dot */}
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, flexShrink: 0 }}>
                          <div style={{ fontFamily: "'Fraunces',serif", fontSize: 16, fontWeight: 700, color: cfg.accent }}>{cfg.score}</div>
                          <div style={{ fontSize: 9, color: '#94a3b8', fontWeight: 600 }}>SCORE</div>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            )}
          </div>
        </TiltCard>
      </motion.div>
    </div>
  );
};

export default MoodTracker;