import React, { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Wind, Brain, Heart, Zap, Star, Gamepad2,
  RotateCcw, Play, Pause, X, CheckCircle,
  Trophy, Clock, ArrowRight, Sparkles
} from 'lucide-react';

/* ═══════════════════════════════════════════════
   DATA
═══════════════════════════════════════════════ */
const GAMES = [
  {
    id: 'breathing',
    icon: Wind,
    gradient: 'from-sky-400 to-cyan-500',
    glow: 'rgba(14,165,233,0.35)',
    accent: '#0284c7',
    lightAccent: 'rgba(14,165,233,0.1)',
    borderAccent: 'rgba(14,165,233,0.25)',
    tag: 'Calm',
    title: '4-7-8 Breathing',
    desc: 'A guided breathing exercise to reduce anxiety and promote deep relaxation instantly.',
    duration: '3 min',
    xp: 20,
    benefit: 'Reduces anxiety',
    emoji: '🌬️',
  },
  {
    id: 'memory',
    icon: Brain,
    gradient: 'from-violet-400 to-purple-500',
    glow: 'rgba(139,92,246,0.35)',
    accent: '#7c3aed',
    lightAccent: 'rgba(139,92,246,0.1)',
    borderAccent: 'rgba(139,92,246,0.25)',
    tag: 'Focus',
    title: 'Memory Match',
    desc: 'Flip and match pairs to sharpen memory, boost concentration and train your mind.',
    duration: '5 min',
    xp: 30,
    benefit: 'Sharpens memory',
    emoji: '🧩',
  },
  {
    id: 'gratitude',
    icon: Heart,
    gradient: 'from-pink-400 to-rose-500',
    glow: 'rgba(244,114,182,0.35)',
    accent: '#db2777',
    lightAccent: 'rgba(244,114,182,0.1)',
    borderAccent: 'rgba(244,114,182,0.25)',
    tag: 'Positivity',
    title: 'Gratitude Jar',
    desc: "Capture 3 things you're grateful for today. Rewire your brain for lasting positivity.",
    duration: '2 min',
    xp: 15,
    benefit: 'Builds positivity',
    emoji: '🫙',
  },
  {
    id: 'focus',
    icon: Zap,
    gradient: 'from-amber-400 to-orange-500',
    glow: 'rgba(251,191,36,0.35)',
    accent: '#d97706',
    lightAccent: 'rgba(251,191,36,0.1)',
    borderAccent: 'rgba(251,191,36,0.25)',
    tag: 'Productivity',
    title: 'Focus Timer',
    desc: 'Pomodoro-style deep work sessions with calming intervals and progress tracking.',
    duration: '25 min',
    xp: 50,
    benefit: 'Boosts focus',
    emoji: '⏱️',
  },
  {
    id: 'affirmation',
    icon: Star,
    gradient: 'from-emerald-400 to-teal-500',
    glow: 'rgba(16,185,129,0.35)',
    accent: '#059669',
    lightAccent: 'rgba(16,185,129,0.1)',
    borderAccent: 'rgba(16,185,129,0.25)',
    tag: 'Self-Care',
    title: 'Daily Affirmation',
    desc: 'Receive a personalised positive affirmation and reflect on your unique strengths today.',
    duration: '1 min',
    xp: 10,
    benefit: 'Builds self-love',
    emoji: '⭐',
  },
  {
    id: 'wordzen',
    icon: Brain,
    gradient: 'from-blue-400 to-indigo-500',
    glow: 'rgba(59,130,246,0.35)',
    accent: '#2563eb',
    lightAccent: 'rgba(59,130,246,0.1)',
    borderAccent: 'rgba(59,130,246,0.25)',
    tag: 'Zen',
    title: 'Word Zen',
    desc: 'Find hidden calm words in a relaxing letter grid. No pressure — just pure flow state.',
    duration: '5 min',
    xp: 25,
    benefit: 'Induces flow state',
    emoji: '🔤',
  },
  {
    id: 'colorbreath',
    icon: Wind,
    gradient: 'from-teal-400 to-cyan-600',
    glow: 'rgba(20,184,166,0.35)',
    accent: '#0d9488',
    lightAccent: 'rgba(20,184,166,0.1)',
    borderAccent: 'rgba(20,184,166,0.25)',
    tag: 'Mindfulness',
    title: 'Color Meditation',
    desc: 'Watch calming colors shift and breathe along with the visual rhythm for deep mindfulness.',
    duration: '4 min',
    xp: 20,
    benefit: 'Deep relaxation',
    emoji: '🌈',
  },
  {
    id: 'zengarden',
    icon: Sparkles,
    gradient: 'from-green-400 to-emerald-600',
    glow: 'rgba(34,197,94,0.35)',
    accent: '#16a34a',
    lightAccent: 'rgba(34,197,94,0.1)',
    borderAccent: 'rgba(34,197,94,0.25)',
    tag: 'Calm',
    title: 'Zen Garden',
    desc: 'Draw patterns in sand, plant virtual flowers — a digital sensory garden for your mind.',
    duration: 'Open-ended',
    xp: 15,
    benefit: 'Sensory calm',
    emoji: '🌸',
  },
];

const AFFIRMATIONS = [
  "You are stronger than you know and braver than you feel.",
  "Every small step forward is still progress worth celebrating.",
  "You deserve peace, rest, and all good things that come your way.",
  "Your feelings are valid. Your journey is uniquely beautiful.",
  "Today you showed up — that takes real courage.",
  "You are enough, exactly as you are right now.",
  "Healing is not linear, and that is perfectly okay.",
];

const MEMORY_ITEMS = ['🌸', '🌊', '🦋', '🌈', '🌙', '⭐', '🍀', '🎵'];

const ZEN_COLORS = [
  ['#bae6fd', '#7dd3fc', '#38bdf8', '#0ea5e9'],
  ['#bbf7d0', '#86efac', '#4ade80', '#22c55e'],
  ['#ddd6fe', '#c4b5fd', '#a78bfa', '#8b5cf6'],
  ['#fde68a', '#fcd34d', '#fbbf24', '#f59e0b'],
  ['#fbcfe8', '#f9a8d4', '#f472b6', '#ec4899'],
];

/* ═══════════════════════════════════════════════
   UTILITIES
═══════════════════════════════════════════════ */
function TiltCard({ children, style: ext = {}, onClick, className = '' }) {
  const [t, setT] = useState({ rx: 0, ry: 0, hov: false });
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setT({ rx: -(((e.clientY - r.top) / r.height) - 0.5) * 9, ry: (((e.clientX - r.left) / r.width) - 0.5) * 9, hov: true });
  };
  const leave = () => setT({ rx: 0, ry: 0, hov: false });
  return (
    <div onMouseMove={move} onMouseLeave={leave} onClick={onClick} className={className}
      style={{ transform: `perspective(900px) rotateX(${t.rx}deg) rotateY(${t.ry}deg) scale3d(${t.hov ? 1.025 : 1},${t.hov ? 1.025 : 1},1)`, transition: 'transform 0.15s ease', transformStyle: 'preserve-3d', cursor: onClick ? 'pointer' : 'default', ...ext }}>
      {children}
    </div>
  );
}

/* ═══════════════════════════════════════════════
   INDIVIDUAL GAMES
═══════════════════════════════════════════════ */

/* ── 1. BREATHING ── */
function BreathingGame({ onComplete }) {
  const phases = [
    { label: 'Inhale', dur: 4, color: '#0284c7', desc: 'Breathe in slowly...' },
    { label: 'Hold', dur: 7, color: '#7c3aed', desc: 'Hold gently...' },
    { label: 'Exhale', dur: 8, color: '#059669', desc: 'Release slowly...' },
  ];
  const [running, setRunning] = useState(false);
  const [phaseIdx, setPhaseIdx] = useState(0);
  const [count, setCount] = useState(0);
  const [cycles, setCycles] = useState(0);
  const [done, setDone] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!running) return;
    ref.current = setInterval(() => {
      setCount(c => {
        const dur = phases[phaseIdx].dur;
        if (c + 1 >= dur) {
          const next = (phaseIdx + 1) % 3;
          setPhaseIdx(next);
          if (next === 0) {
            setCycles(cy => {
              const nc = cy + 1;
              if (nc >= 3) { setRunning(false); setDone(true); onComplete?.(); }
              return nc;
            });
          }
          return 0;
        }
        return c + 1;
      });
    }, 1000);
    return () => clearInterval(ref.current);
  }, [running, phaseIdx]);

  const phase = phases[phaseIdx];
  const prog = (count / phase.dur) * 100;
  const size = running ? (phaseIdx === 0 ? 168 : phaseIdx === 2 ? 88 : 130) : 120;
  const r = 56;
  const circ = 2 * Math.PI * r;

  return (
    <div style={{ textAlign: 'center', padding: '10px 0' }}>
      {done ? (
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}>
          <div style={{ fontSize: 56, marginBottom: 16 }}>🌬️</div>
          <h3 style={{ fontFamily: "'Fraunces',serif", fontSize: 22, color: '#0c2a3a', marginBottom: 8 }}>3 Cycles Complete!</h3>
          <p style={{ color: '#64748b', fontSize: 14, marginBottom: 20 }}>Your nervous system is calmer now. Take a moment to notice how you feel.</p>
          <button onClick={() => { setDone(false); setPhaseIdx(0); setCount(0); setCycles(0); }}
            style={{ padding: '11px 24px', borderRadius: 12, background: 'linear-gradient(135deg,#0284c7,#0ea5e9)', color: '#fff', fontWeight: 700, border: 'none', cursor: 'pointer', fontFamily: "'DM Sans',sans-serif" }}>
            Breathe Again
          </button>
        </motion.div>
      ) : (
        <>
          <div style={{ position: 'relative', width: 140, height: 140, margin: '0 auto 20px' }}>
            {/* outer pulse rings */}
            {running && [1, 2, 3].map(i => (
              <div key={i} style={{ position: 'absolute', inset: `-${i * 12}px`, borderRadius: '50%', border: `1px solid ${phase.color}`, opacity: 0.15 / i, animation: `ringPulse 2s ${i * 0.3}s ease-in-out infinite`, pointerEvents: 'none' }} />
            ))}
            <svg width="140" height="140" viewBox="0 0 140 140" style={{ position: 'absolute', inset: 0 }}>
              <circle cx="70" cy="70" r={r} fill={`${phase.color}12`} stroke={`${phase.color}25`} strokeWidth="2" />
              <circle cx="70" cy="70" r={r} fill="none" stroke={phase.color} strokeWidth="4"
                strokeDasharray={circ} strokeDashoffset={circ * (1 - prog / 100)}
                strokeLinecap="round"
                style={{ transform: 'rotate(-90deg)', transformOrigin: 'center', transition: 'stroke-dashoffset 0.9s linear' }} />
            </svg>
            {/* breathing circle */}
            <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <div style={{
                width: running ? (phaseIdx === 0 ? 88 : phaseIdx === 2 ? 44 : 70) : 60,
                height: running ? (phaseIdx === 0 ? 88 : phaseIdx === 2 ? 44 : 70) : 60,
                borderRadius: '50%', background: `radial-gradient(circle,${phase.color}40,${phase.color}20)`,
                border: `2px solid ${phase.color}60`,
                transition: 'all 1s ease', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center'
              }}>
                <div style={{ fontSize: 14, fontWeight: 800, color: phase.color, fontFamily: "'Fraunces',serif" }}>
                  {running ? phase.label : '4-7-8'}
                </div>
                {running && <div style={{ fontSize: 11, color: phase.color, opacity: 0.8 }}>{phase.dur - count}s</div>}
              </div>
            </div>
          </div>

          <p style={{ fontSize: 14, color: '#64748b', marginBottom: 6, minHeight: 20 }}>{running ? phase.desc : 'Press start to begin your breathing journey'}</p>
          <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 20 }}>
            {[0, 1, 2].map(i => (
              <div key={i} style={{ width: 24, height: 24, borderRadius: '50%', background: i < cycles ? 'linear-gradient(135deg,#0284c7,#10b981)' : 'rgba(14,165,233,0.15)', border: '1.5px solid rgba(14,165,233,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 11 }}>
                {i < cycles ? '✓' : i + 1}
              </div>
            ))}
          </div>

          <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
            <button onClick={() => setRunning(r => !r)}
              style={{ padding: '12px 28px', borderRadius: 13, background: running ? 'rgba(14,165,233,0.1)' : 'linear-gradient(135deg,#0284c7,#0ea5e9)', color: running ? '#0284c7' : '#fff', fontWeight: 700, border: running ? '1.5px solid rgba(14,165,233,0.3)' : 'none', cursor: 'pointer', fontSize: 15, fontFamily: "'DM Sans',sans-serif", display: 'flex', alignItems: 'center', gap: 8 }}>
              {running ? (<><Pause size={14} />Pause</>) : (<><Play size={14} />Start</>)}
            </button>
            <button onClick={() => { clearInterval(ref.current); setRunning(false); setPhaseIdx(0); setCount(0); setCycles(0); }}
              style={{ padding: '12px 16px', borderRadius: 13, background: 'transparent', color: '#94a3b8', border: '1.5px solid rgba(148,163,184,0.25)', cursor: 'pointer' }}>
              <RotateCcw size={15} />
            </button>
          </div>
        </>
      )}
    </div>
  );
}

/* ── 2. MEMORY MATCH ── */
function MemoryGame({ onComplete }) {
  const shuffle = () => [...MEMORY_ITEMS, ...MEMORY_ITEMS]
    .map((v, i) => ({ id: i, val: v, flipped: false, matched: false }))
    .sort(() => Math.random() - 0.5);
  const [cards, setCards] = useState(shuffle);
  const [selected, setSelected] = useState([]);
  const [moves, setMoves] = useState(0);
  const [done, setDone] = useState(false);
  const [combo, setCombo] = useState(0);

  const flip = (card) => {
    if (card.flipped || card.matched || selected.length >= 2) return;
    const nc = cards.map(c => c.id === card.id ? { ...c, flipped: true } : c);
    const ns = [...selected, card];
    setCards(nc); setSelected(ns);
    if (ns.length === 2) {
      setMoves(m => m + 1);
      if (ns[0].val === ns[1].val) {
        setCombo(c => c + 1);
        setTimeout(() => {
          setCards(c => {
            const updated = c.map(cc => cc.val === ns[0].val ? { ...cc, matched: true } : cc);
            if (updated.every(cc => cc.matched)) { setDone(true); onComplete?.(); }
            return updated;
          });
          setSelected([]);
        }, 350);
      } else {
        setCombo(0);
        setTimeout(() => {
          setCards(c => c.map(cc => (cc.id === ns[0].id || cc.id === ns[1].id) ? { ...cc, flipped: false } : cc));
          setSelected([]);
        }, 700);
      }
    }
  };

  const reset = () => { setCards(shuffle()); setSelected([]); setMoves(0); setDone(false); setCombo(0); };
  const matched = cards.filter(c => c.matched).length / 2;

  return (
    <div>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
        <div style={{ display: 'flex', gap: 14 }}>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: "'Fraunces',serif", fontSize: 20, fontWeight: 700, color: '#7c3aed' }}>{moves}</div>
            <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600 }}>Moves</div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: "'Fraunces',serif", fontSize: 20, fontWeight: 700, color: '#059669' }}>{matched}/{MEMORY_ITEMS.length}</div>
            <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600 }}>Pairs</div>
          </div>
          {combo > 1 && <div style={{ display: 'flex', alignItems: 'center', gap: 4, padding: '4px 10px', borderRadius: 8, background: 'rgba(251,191,36,0.15)', border: '1px solid rgba(251,191,36,0.3)', fontSize: 12, fontWeight: 700, color: '#d97706' }}>🔥 x{combo}</div>}
        </div>
        {done && <span style={{ fontSize: 13, fontWeight: 700, color: '#059669', display: 'flex', alignItems: 'center', gap: 5 }}><CheckCircle size={14} />Done in {moves} moves!</span>}
        <button onClick={reset} style={{ background: 'none', border: '1.5px solid rgba(139,92,246,0.2)', borderRadius: 9, padding: '6px 12px', cursor: 'pointer', color: '#7c3aed', display: 'flex', alignItems: 'center', gap: 5, fontSize: 13, fontFamily: "'DM Sans',sans-serif" }}><RotateCcw size={12} />Reset</button>
      </div>

      {/* progress bar */}
      <div style={{ height: 4, borderRadius: 4, background: 'rgba(139,92,246,0.1)', marginBottom: 16, overflow: 'hidden' }}>
        <motion.div style={{ height: '100%', background: 'linear-gradient(90deg,#7c3aed,#a78bfa)', borderRadius: 4 }}
          animate={{ width: `${(matched / MEMORY_ITEMS.length) * 100}%` }} transition={{ duration: 0.4 }} />
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4,1fr)', gap: 8 }}>
        {cards.map(card => (
          <motion.div key={card.id} onClick={() => flip(card)}
            whileHover={{ scale: card.flipped || card.matched ? 1 : 1.05 }}
            whileTap={{ scale: 0.95 }}
            style={{ aspectRatio: '1', borderRadius: 14, display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 28, cursor: card.matched ? 'default' : 'pointer', background: card.flipped || card.matched ? 'linear-gradient(135deg,rgba(221,214,254,0.8),rgba(196,181,253,0.6))' : 'rgba(255,255,255,0.7)', border: `1.5px solid ${card.matched ? 'rgba(139,92,246,0.4)' : card.flipped ? 'rgba(139,92,246,0.3)' : 'rgba(139,92,246,0.12)'}`, boxShadow: card.matched ? '0 4px 12px rgba(139,92,246,0.2)' : 'none', transition: 'all 0.25s ease', backdropFilter: 'blur(10px)' }}>
            <AnimatePresence mode="wait">
              {card.flipped || card.matched
                ? <motion.span key="front" initial={{ rotateY: 90, scale: 0.6 }} animate={{ rotateY: 0, scale: 1 }} exit={{ rotateY: 90 }} transition={{ duration: 0.2 }}>{card.val}</motion.span>
                : <motion.span key="back" style={{ fontSize: 18, color: 'rgba(139,92,246,0.4)', fontWeight: 800 }}>?</motion.span>
              }
            </AnimatePresence>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ── 3. GRATITUDE JAR ── */
function GratitudeGame({ onComplete }) {
  const [entries, setEntries] = useState(['', '', '']);
  const [saved, setSaved] = useState(false);
  const [focused, setFocused] = useState(null);
  const prompts = ['A person who made you smile recently…', 'Something about your body you appreciate…', 'A small moment of joy from this week…'];

  const save = () => {
    if (entries.some(e => e.trim())) { setSaved(true); onComplete?.(); }
  };

  return (
    <div>
      {!saved ? (
        <>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '12px 16px', borderRadius: 14, background: 'rgba(244,114,182,0.07)', border: '1px solid rgba(244,114,182,0.15)', marginBottom: 20 }}>
            <span style={{ fontSize: 22 }}>💡</span>
            <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.6, margin: 0 }}>
              Gratitude rewires the brain's reward system. Even 1 entry a day builds lasting mental resilience.
            </p>
          </div>
          {entries.map((e, i) => (
            <div key={i} style={{ marginBottom: 16 }}>
              <label style={{ fontSize: 12, fontWeight: 700, color: '#be185d', marginBottom: 6, display: 'block', letterSpacing: 0.5 }}>
                {i + 1}. {prompts[i]}
              </label>
              <textarea value={e}
                onChange={ev => { const n = [...entries]; n[i] = ev.target.value; setEntries(n); }}
                onFocus={() => setFocused(i)} onBlur={() => setFocused(null)}
                placeholder="Write freely…" rows={2}
                style={{ width: '100%', padding: '12px 14px', borderRadius: 13, fontSize: 14, resize: 'none', background: focused === i ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.75)', border: `1.5px solid ${focused === i ? 'rgba(244,114,182,0.45)' : 'rgba(244,114,182,0.18)'}`, color: '#0c2a3a', outline: 'none', fontFamily: "'DM Sans',sans-serif", boxShadow: focused === i ? '0 0 0 3px rgba(244,114,182,0.08)' : 'none', transition: 'all 0.2s' }} />
            </div>
          ))}
          <button onClick={save}
            style={{ width: '100%', padding: '13px', borderRadius: 13, background: 'linear-gradient(135deg,#db2777,#f472b6)', color: '#fff', fontWeight: 700, fontSize: 15, border: 'none', cursor: 'pointer', fontFamily: "'DM Sans',sans-serif", boxShadow: '0 4px 18px rgba(219,39,119,0.32)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8 }}>
            <Heart size={16} />Save to Gratitude Jar 💝
          </button>
        </>
      ) : (
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} style={{ textAlign: 'center', padding: '8px 0' }}>
          <div style={{ fontSize: 52, marginBottom: 14 }}>🫙</div>
          <h3 style={{ fontFamily: "'Fraunces',serif", fontSize: 22, fontWeight: 700, color: '#0c2a3a', marginBottom: 8 }}>Added to your jar!</h3>
          <p style={{ color: '#64748b', fontSize: 14, lineHeight: 1.7, marginBottom: 18 }}>Your gratitude practice is building a healthier mind, one entry at a time.</p>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            {entries.filter(e => e.trim()).map((e, i) => (
              <div key={i} style={{ padding: '10px 16px', borderRadius: 12, background: 'rgba(244,114,182,0.07)', border: '1px solid rgba(244,114,182,0.15)', fontSize: 14, color: '#0c2a3a', textAlign: 'left', lineHeight: 1.55 }}>
                {i + 1}. {e}
              </div>
            ))}
          </div>
        </motion.div>
      )}
    </div>
  );
}

/* ── 4. FOCUS TIMER ── */
function FocusGame({ onComplete }) {
  const presets = [{ m: 5, label: '5 min' }, { m: 15, label: '15 min' }, { m: 25, label: 'Pomodoro' }];
  const [preset, setPreset] = useState(2);
  const [mins, setMins] = useState(25);
  const [secs, setSecs] = useState(0);
  const [running, setRunning] = useState(false);
  const [done, setDone] = useState(false);
  const totalRef = useRef(25 * 60);
  const elapsedRef = useRef(0);
  const timerRef = useRef(null);

  useEffect(() => {
    if (!running) return;
    timerRef.current = setInterval(() => {
      elapsedRef.current += 1;
      const rem = totalRef.current - elapsedRef.current;
      if (rem <= 0) { clearInterval(timerRef.current); setRunning(false); setMins(0); setSecs(0); setDone(true); onComplete?.(); return; }
      setMins(Math.floor(rem / 60)); setSecs(rem % 60);
    }, 1000);
    return () => clearInterval(timerRef.current);
  }, [running]);

  const reset = (idx) => {
    clearInterval(timerRef.current);
    const m = presets[idx].m;
    totalRef.current = m * 60; elapsedRef.current = 0;
    setPreset(idx); setMins(m); setSecs(0); setRunning(false); setDone(false);
  };

  const prog = (elapsedRef.current / totalRef.current) * 100;
  const r = 60; const circ = 2 * Math.PI * r;

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ display: 'flex', gap: 8, justifyContent: 'center', marginBottom: 22 }}>
        {presets.map((p, i) => (
          <button key={i} onClick={() => reset(i)}
            style={{ padding: '8px 18px', borderRadius: 11, border: `1.5px solid ${preset === i ? 'rgba(217,119,6,0.45)' : 'rgba(148,163,184,0.2)'}`, background: preset === i ? 'rgba(251,191,36,0.12)' : 'transparent', color: preset === i ? '#d97706' : '#94a3b8', fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: "'DM Sans',sans-serif", transition: 'all 0.2s' }}>
            {p.label}
          </button>
        ))}
      </div>

      <div style={{ position: 'relative', width: 156, height: 156, margin: '0 auto 22px' }}>
        <svg width="156" height="156" viewBox="0 0 156 156">
          <circle cx="78" cy="78" r={r} fill="rgba(251,191,36,0.06)" stroke="rgba(251,191,36,0.15)" strokeWidth="2" />
          <circle cx="78" cy="78" r={r} fill="none" stroke={done ? '#059669' : '#d97706'} strokeWidth="5"
            strokeDasharray={circ} strokeDashoffset={circ * (1 - prog / 100)}
            strokeLinecap="round"
            style={{ transform: 'rotate(-90deg)', transformOrigin: 'center', transition: 'stroke-dashoffset 0.9s linear, stroke 0.3s' }} />
        </svg>
        <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
          {done
            ? <><div style={{ fontSize: 30 }}>✅</div><div style={{ fontSize: 13, color: '#059669', fontWeight: 700, marginTop: 4 }}>Done!</div></>
            : <><div style={{ fontFamily: "'Fraunces',serif", fontSize: 28, fontWeight: 700, color: '#d97706', lineHeight: 1 }}>{String(mins).padStart(2, '0')}:{String(secs).padStart(2, '0')}</div><div style={{ fontSize: 11, color: '#94a3b8', marginTop: 4, fontWeight: 600 }}>Focus</div></>
          }
        </div>
      </div>

      {/* segment bars */}
      <div style={{ display: 'flex', gap: 4, justifyContent: 'center', marginBottom: 20 }}>
        {Array.from({ length: 5 }).map((_, i) => (
          <div key={i} style={{ width: 28, height: 4, borderRadius: 3, background: prog >= (i + 1) * 20 ? '#d97706' : 'rgba(251,191,36,0.2)', transition: 'background 0.3s' }} />
        ))}
      </div>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
        <button onClick={() => setRunning(r => !r)} disabled={done}
          style={{ padding: '12px 28px', borderRadius: 13, background: running ? 'rgba(217,119,6,0.1)' : 'linear-gradient(135deg,#d97706,#fbbf24)', color: running ? '#d97706' : '#fff', fontWeight: 700, border: running ? '1.5px solid rgba(217,119,6,0.3)' : 'none', cursor: 'pointer', fontFamily: "'DM Sans',sans-serif", display: 'flex', alignItems: 'center', gap: 8, fontSize: 15, opacity: done ? 0.5 : 1 }}>
          {running ? <><Pause size={14} />Pause</> : <><Play size={14} />Start</>}
        </button>
        <button onClick={() => reset(preset)}
          style={{ padding: '12px 16px', borderRadius: 13, background: 'transparent', color: '#94a3b8', border: '1.5px solid rgba(148,163,184,0.25)', cursor: 'pointer' }}>
          <RotateCcw size={15} />
        </button>
      </div>
    </div>
  );
}

/* ── 5. AFFIRMATION ── */
function AffirmationGame({ onComplete }) {
  const [idx, setIdx] = useState(() => Math.floor(Math.random() * AFFIRMATIONS.length));
  const [liked, setLiked] = useState([]);

  useEffect(() => { onComplete?.(); }, []);

  const next = () => setIdx(i => (i + 1) % AFFIRMATIONS.length);
  const like = () => { if (!liked.includes(idx)) setLiked(l => [...l, idx]); };

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ padding: '24px 16px', borderRadius: 20, background: 'linear-gradient(135deg,rgba(220,252,231,0.6),rgba(209,250,229,0.4))', border: '1px solid rgba(16,185,129,0.15)', marginBottom: 20 }}>
        <div style={{ fontSize: 40, marginBottom: 16 }}>⭐</div>
        <AnimatePresence mode="wait">
          <motion.blockquote key={idx} initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: 0.4 }}
            style={{ fontFamily: "'Fraunces',serif", fontSize: 18, fontWeight: 700, color: '#0c2a3a', lineHeight: 1.6, fontStyle: 'italic', margin: 0 }}>
            "{AFFIRMATIONS[idx]}"
          </motion.blockquote>
        </AnimatePresence>
      </div>
      <p style={{ color: '#64748b', fontSize: 13, marginBottom: 20 }}>Read slowly. Breathe it in. You deserve these words 🌿</p>
      <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
        <button onClick={like}
          style={{ padding: '11px 20px', borderRadius: 12, background: liked.includes(idx) ? 'rgba(244,114,182,0.12)' : 'rgba(255,255,255,0.8)', color: liked.includes(idx) ? '#db2777' : '#94a3b8', fontWeight: 700, border: `1.5px solid ${liked.includes(idx) ? 'rgba(244,114,182,0.35)' : 'rgba(148,163,184,0.25)'}`, cursor: 'pointer', fontFamily: "'DM Sans',sans-serif", fontSize: 15 }}>
          {liked.includes(idx) ? '❤️ Loved' : '🤍 Love it'}
        </button>
        <button onClick={next}
          style={{ padding: '11px 22px', borderRadius: 12, background: 'linear-gradient(135deg,#059669,#10b981)', color: '#fff', fontWeight: 700, fontSize: 14, border: 'none', cursor: 'pointer', fontFamily: "'DM Sans',sans-serif", boxShadow: '0 4px 14px rgba(5,150,105,0.3)', display: 'flex', alignItems: 'center', gap: 7 }}>
          Next <ArrowRight size={14} />
        </button>
      </div>
      {liked.length > 0 && (
        <p style={{ fontSize: 12, color: '#059669', marginTop: 14, fontWeight: 600 }}>
          ❤️ {liked.length} affirmation{liked.length > 1 ? 's' : ''} saved to your heart
        </p>
      )}
    </div>
  );
}

/* ── 6. WORD ZEN ── */
const ZEN_WORDS = ['CALM', 'REST', 'FLOW', 'HEAL', 'LOVE', 'HOPE', 'PEACE', 'JOY'];
const GS = 8;
function buildGrid() {
  const grid = Array.from({ length: GS }, () => Array(GS).fill(''));
  const placed = [];
  const dirs = [[0, 1], [1, 0], [1, 1], [0, -1]];
  for (const word of ZEN_WORDS.slice(0, 6)) {
    let tries = 0;
    while (tries++ < 200) {
      const [dr, dc] = dirs[Math.floor(Math.random() * dirs.length)];
      const rr = Math.floor(Math.random() * GS);
      const cc = Math.floor(Math.random() * GS);
      let fits = true;
      for (let i = 0; i < word.length; i++) {
        const nr = rr + dr * i, nc = cc + dc * i;
        if (nr < 0 || nr >= GS || nc < 0 || nc >= GS) { fits = false; break; }
        if (grid[nr][nc] && grid[nr][nc] !== word[i]) { fits = false; break; }
      }
      if (fits) {
        for (let i = 0; i < word.length; i++) grid[rr + dr * i][cc + dc * i] = word[i];
        placed.push(word); break;
      }
    }
  }
  const alpha = 'ABCDEFGHJKLMNPQRSTUVWXYZ';
  for (let r = 0; r < GS; r++) for (let c = 0; c < GS; c++) if (!grid[r][c]) grid[r][c] = alpha[Math.floor(Math.random() * alpha.length)];
  return { grid, words: placed };
}

function WordZenGame({ onComplete }) {
  const [{ grid, words }] = useState(buildGrid);
  const [found, setFound] = useState([]);
  const [sel, setSel] = useState([]);
  const [flash, setFlash] = useState(null);
  const [selecting, setSelecting] = useState(false);

  const handleCell = (r, c) => {
    const key = `${r}-${c}`;
    setSel(s => s.includes(key) ? s.filter(k => k !== key) : [...s, key]);
  };

  const checkWord = () => {
    const word = sel.map(k => { const [r, c] = k.split('-'); return grid[Number(r)][Number(c)]; }).join('');
    const rev = word.split('').reverse().join('');
    const match = words.find(w => w === word || w === rev);
    if (match && !found.includes(match)) {
      setFound(f => { const nf = [...f, match]; if (nf.length >= words.length) onComplete?.(); return nf; });
      setFlash({ word: match, good: true });
      setTimeout(() => setFlash(null), 1200);
    } else if (word.length >= 3) {
      setFlash({ word: 'Try again', good: false });
      setTimeout(() => setFlash(null), 900);
    }
    setSel([]);
  };

  return (
    <div>
      {/* word chips */}
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 14 }}>
        {words.map(w => (
          <span key={w} style={{ padding: '4px 12px', borderRadius: 100, fontSize: 12, fontWeight: 700, background: found.includes(w) ? 'rgba(16,185,129,0.15)' : 'rgba(59,130,246,0.08)', color: found.includes(w) ? '#059669' : '#2563eb', border: `1px solid ${found.includes(w) ? 'rgba(16,185,129,0.3)' : 'rgba(59,130,246,0.15)'}`, textDecoration: found.includes(w) ? 'line-through' : 'none', transition: 'all 0.3s' }}>
            {found.includes(w) ? '✓ ' : ''}{w}
          </span>
        ))}
      </div>
      <AnimatePresence>
        {flash && (
          <motion.div initial={{ opacity: 0, y: -8, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -4 }}
            style={{ textAlign: 'center', padding: '8px', borderRadius: 10, background: flash.good ? 'rgba(16,185,129,0.1)' : 'rgba(239,68,68,0.08)', color: flash.good ? '#059669' : '#dc2626', fontWeight: 700, marginBottom: 10, fontSize: 14, border: `1px solid ${flash.good ? 'rgba(16,185,129,0.2)' : 'rgba(239,68,68,0.15)'}` }}>
            {flash.good ? `✓ Found: ${flash.word}!` : flash.word}
          </motion.div>
        )}
      </AnimatePresence>

      <div style={{ display: 'inline-grid', gridTemplateColumns: `repeat(${GS},1fr)`, gap: 4, marginBottom: 14 }}>
        {grid.map((row, r) => row.map((letter, c) => {
          const key = `${r}-${c}`;
          const isSel = sel.includes(key);
          return (
            <motion.div key={key} onClick={() => handleCell(r, c)}
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              style={{ width: 34, height: 34, display: 'flex', alignItems: 'center', justifyContent: 'center', borderRadius: 8, cursor: 'pointer', fontWeight: 700, fontSize: 14, background: isSel ? 'linear-gradient(135deg,rgba(59,130,246,0.25),rgba(99,102,241,0.2))' : 'rgba(255,255,255,0.6)', border: `1.5px solid ${isSel ? 'rgba(59,130,246,0.4)' : 'rgba(14,165,233,0.1)'}`, color: '#0c2a3a', transition: 'background 0.15s, border-color 0.15s', transform: isSel ? 'scale(1.1)' : 'scale(1)' }}>
              {letter}
            </motion.div>
          );
        }))}
      </div>
      <div style={{ display: 'flex', gap: 10 }}>
        <button onClick={checkWord}
          style={{ flex: 1, padding: '11px', borderRadius: 12, background: sel.length > 0 ? 'linear-gradient(135deg,#2563eb,#6366f1)' : 'rgba(148,163,184,0.15)', color: sel.length > 0 ? '#fff' : '#94a3b8', fontWeight: 700, fontSize: 14, border: 'none', cursor: sel.length > 0 ? 'pointer' : 'default', fontFamily: "'DM Sans',sans-serif", boxShadow: sel.length > 0 ? '0 4px 14px rgba(37,99,235,0.3)' : 'none', transition: 'all 0.2s' }}>
          Check Word ✓ {sel.length > 0 && `(${sel.length})`}
        </button>
        <button onClick={() => setSel([])}
          style={{ padding: '11px 16px', borderRadius: 12, background: 'transparent', color: '#94a3b8', border: '1.5px solid rgba(148,163,184,0.25)', cursor: 'pointer' }}>
          <X size={15} />
        </button>
      </div>
    </div>
  );
}

/* ── 7. COLOR MEDITATION ── */
function ColorBreathGame({ onComplete }) {
  const [phase, setPhase] = useState(0);
  const [colorSet, setColorSet] = useState(0);
  const [running, setRunning] = useState(false);
  const [tick, setTick] = useState(0);
  const [rounds, setRounds] = useState(0);
  const ref = useRef(null);
  const phases = ['Inhale…', 'Hold…', 'Exhale…'];
  const phaseDur = [4, 4, 6];

  useEffect(() => {
    if (!running) return;
    ref.current = setInterval(() => {
      setTick(t => {
        if (t + 1 >= phaseDur[phase]) {
          const np = (phase + 1) % 3;
          setPhase(np);
          if (np === 0) { setColorSet(cs => (cs + 1) % ZEN_COLORS.length); setRounds(r => { if (r + 1 >= 4) { setRunning(false); onComplete?.(); } return r + 1; }); }
          return 0;
        }
        return t + 1;
      });
    }, 1000);
    return () => clearInterval(ref.current);
  }, [running, phase]);

  const colors = ZEN_COLORS[colorSet];
  const grad = `radial-gradient(circle at center, ${colors[0]}, ${colors[1]}, ${colors[2]}, ${colors[3]})`;
  const bubbleSize = running ? (phase === 0 ? 200 : phase === 2 ? 80 : 150) : 120;

  return (
    <div style={{ textAlign: 'center' }}>
      <div style={{ position: 'relative', height: 220, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 20 }}>
        <AnimatePresence mode="wait">
          <motion.div key={`${colorSet}-${phase}`}
            initial={{ scale: phase === 0 ? 0.5 : 1.2, opacity: 0.6 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: phaseDur[phase] * 0.9, ease: phase === 0 ? 'easeIn' : 'easeOut' }}
            style={{ width: bubbleSize, height: bubbleSize, borderRadius: '50%', background: grad, boxShadow: `0 0 60px ${colors[2]}60`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexDirection: 'column', transition: 'box-shadow 0.5s' }}>
            <div style={{ fontSize: 16, fontWeight: 700, color: 'rgba(12,42,58,0.7)', fontFamily: "'Fraunces',serif" }}>
              {running ? phases[phase] : 'Ready'}
            </div>
            {running && <div style={{ fontSize: 12, color: 'rgba(12,42,58,0.5)', marginTop: 3 }}>{phaseDur[phase] - tick}s</div>}
          </motion.div>
        </AnimatePresence>
      </div>

      <div style={{ display: 'flex', gap: 6, justifyContent: 'center', marginBottom: 18 }}>
        {ZEN_COLORS.map((cs, i) => (
          <div key={i} style={{ width: 16, height: 16, borderRadius: '50%', background: cs[1], opacity: i === colorSet ? 1 : 0.35, transition: 'opacity 0.4s', border: '1.5px solid rgba(255,255,255,0.5)' }} />
        ))}
        <span style={{ fontSize: 12, color: '#94a3b8', marginLeft: 8, fontWeight: 600 }}>{rounds}/4 rounds</span>
      </div>

      <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
        <button onClick={() => setRunning(r => !r)}
          style={{ padding: '12px 28px', borderRadius: 13, background: running ? `${colors[3]}20` : `linear-gradient(135deg,${colors[2]},${colors[3]})`, color: running ? colors[3] : '#fff', fontWeight: 700, border: running ? `1.5px solid ${colors[3]}50` : 'none', cursor: 'pointer', fontSize: 15, fontFamily: "'DM Sans',sans-serif", transition: 'all 0.3s', display: 'flex', alignItems: 'center', gap: 8 }}>
          {running ? <><Pause size={14} />Pause</> : <><Play size={14} />Start</>}
        </button>
        <button onClick={() => { clearInterval(ref.current); setRunning(false); setPhase(0); setTick(0); setRounds(0); setColorSet(0); }}
          style={{ padding: '12px 16px', borderRadius: 13, background: 'transparent', color: '#94a3b8', border: '1.5px solid rgba(148,163,184,0.25)', cursor: 'pointer' }}>
          <RotateCcw size={15} />
        </button>
      </div>
    </div>
  );
}

/* ── 8. ZEN GARDEN ── */
function ZenGardenGame({ onComplete }) {
  const canvasRef = useRef(null);
  const [tool, setTool] = useState('rake');
  const [color, setColor] = useState('#bae6fd');
  const [drawing, setDrawing] = useState(false);
  const [flowers, setFlowers] = useState([]);
  const lastPos = useRef(null);
  const completedRef = useRef(false);

  const draw = useCallback((e) => {
    if (!drawing || tool !== 'rake') return;
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const rect = canvas.getBoundingClientRect();
    const x = (e.clientX || e.touches?.[0]?.clientX) - rect.left;
    const y = (e.clientY || e.touches?.[0]?.clientY) - rect.top;
    if (lastPos.current) {
      ctx.beginPath();
      ctx.strokeStyle = color; ctx.lineWidth = 2; ctx.globalAlpha = 0.55;
      ctx.lineCap = 'round';
      for (let i = -2; i <= 2; i++) {
        ctx.moveTo(lastPos.current.x + i * 5, lastPos.current.y);
        ctx.lineTo(x + i * 5, y);
      }
      ctx.stroke(); ctx.globalAlpha = 1;
    }
    lastPos.current = { x, y };
    if (!completedRef.current) { completedRef.current = true; onComplete?.(); }
  }, [drawing, tool, color]);

  const placeFlower = (e) => {
    if (tool !== 'flower') return;
    const canvas = canvasRef.current; if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const x = e.clientX - rect.left; const y = e.clientY - rect.top;
    setFlowers(f => [...f, { x, y, color, id: Date.now() }]);
    if (!completedRef.current) { completedRef.current = true; onComplete?.(); }
  };

  const clear = () => {
    const canvas = canvasRef.current; if (!canvas) return;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setFlowers([]);
  };

  const sandColors = ['#bae6fd', '#a7f3d0', '#fde68a', '#fbcfe8', '#ddd6fe'];

  return (
    <div>
      {/* toolbar */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 14, flexWrap: 'wrap' }}>
        <div style={{ display: 'flex', gap: 6 }}>
          {['rake', 'flower'].map(t => (
            <button key={t} onClick={() => setTool(t)}
              style={{ padding: '7px 14px', borderRadius: 10, border: `1.5px solid ${tool === t ? 'rgba(14,165,233,0.4)' : 'rgba(148,163,184,0.2)'}`, background: tool === t ? 'rgba(14,165,233,0.1)' : 'transparent', color: tool === t ? '#0284c7' : '#64748b', fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: "'DM Sans',sans-serif" }}>
              {t === 'rake' ? '🪨 Rake' : '🌸 Flower'}
            </button>
          ))}
        </div>
        <div style={{ display: 'flex', gap: 5 }}>
          {sandColors.map(c => (
            <div key={c} onClick={() => setColor(c)}
              style={{ width: 24, height: 24, borderRadius: '50%', background: c, cursor: 'pointer', border: color === c ? '2.5px solid #0284c7' : '2px solid rgba(255,255,255,0.7)', transition: 'border 0.2s', transform: color === c ? 'scale(1.2)' : 'scale(1)' }} />
          ))}
        </div>
        <button onClick={clear} style={{ marginLeft: 'auto', padding: '7px 14px', borderRadius: 10, border: '1.5px solid rgba(148,163,184,0.2)', background: 'transparent', color: '#94a3b8', fontWeight: 600, fontSize: 13, cursor: 'pointer', fontFamily: "'DM Sans',sans-serif" }}>
          Clear
        </button>
      </div>

      {/* canvas */}
      <div style={{ position: 'relative', borderRadius: 18, overflow: 'hidden', border: '1.5px solid rgba(14,165,233,0.15)', background: 'linear-gradient(135deg,rgba(254,249,195,0.5),rgba(255,247,237,0.6))', boxShadow: '0 4px 20px rgba(14,165,233,0.08)' }}>
        <canvas ref={canvasRef} width={420} height={240}
          style={{ display: 'block', width: '100%', height: 'auto', cursor: tool === 'rake' ? 'crosshair' : 'cell' }}
          onMouseDown={() => setDrawing(true)}
          onMouseUp={() => { setDrawing(false); lastPos.current = null; }}
          onMouseLeave={() => { setDrawing(false); lastPos.current = null; }}
          onMouseMove={draw}
          onClick={placeFlower} />
        {flowers.map(f => (
          <div key={f.id} style={{ position: 'absolute', left: `${(f.x / 420) * 100}%`, top: `${(f.y / 240) * 100}%`, transform: 'translate(-50%,-50%)', fontSize: 20, pointerEvents: 'none', userSelect: 'none', filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.1))' }}>
            🌸
          </div>
        ))}
        <div style={{ position: 'absolute', bottom: 8, right: 10, fontSize: 11, color: 'rgba(14,165,233,0.4)', fontWeight: 600, pointerEvents: 'none' }}>
          {tool === 'rake' ? 'Draw rake lines in the sand' : 'Click to place flowers'}
        </div>
      </div>
    </div>
  );
}

const GameComponents = {
  breathing: BreathingGame,
  memory: MemoryGame,
  gratitude: GratitudeGame,
  focus: FocusGame,
  affirmation: AffirmationGame,
  wordzen: WordZenGame,
  colorbreath: ColorBreathGame,
  zengarden: ZenGardenGame,
};

/* ═══════════════════════════════════════════════
   GAME MODAL
═══════════════════════════════════════════════ */
function GameModal({ game, onClose, onXpEarn }) {
  const [completed, setCompleted] = useState(false);
  const GameComp = GameComponents[game.id];

  const handleComplete = () => {
    if (!completed) { setCompleted(true); onXpEarn?.(game.xp); }
  };

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
      style={{ position: 'fixed', inset: 0, background: 'rgba(12,42,58,0.5)', backdropFilter: 'blur(10px)', zIndex: 300, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
      onClick={e => { if (e.target === e.currentTarget) onClose(); }}>
      <motion.div initial={{ opacity: 0, y: 32, scale: 0.95 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 20, scale: 0.96 }}
        transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        style={{ background: 'rgba(248,252,255,0.97)', border: '1px solid rgba(14,165,233,0.15)', borderRadius: 28, backdropFilter: 'blur(24px)', boxShadow: '0 24px 72px rgba(14,165,233,0.18)', width: '100%', maxWidth: 500, maxHeight: '90vh', overflowY: 'auto', position: 'relative' }}>

        {/* header */}
        <div style={{ padding: '20px 24px 16px', borderBottom: '1px solid rgba(14,165,233,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'sticky', top: 0, background: 'rgba(248,252,255,0.97)', borderRadius: '28px 28px 0 0', zIndex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div className={`bg-linear-to-br ${game.gradient}`}
              style={{ width: 42, height: 42, borderRadius: 13, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 6px 18px ${game.glow}`, background: `linear-gradient(135deg,var(--from),var(--to))` }}>
              <game.icon size={20} color="#fff" strokeWidth={2.2} />
            </div>
            <div>
              <div style={{ fontFamily: "'Fraunces',serif", fontSize: 17, fontWeight: 700, color: '#0c2a3a' }}>{game.title}</div>
              <div style={{ fontSize: 12, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 6 }}>
                <Clock size={11} />{game.duration}
                <span style={{ color: game.accent, fontWeight: 700 }}>+{game.xp} XP</span>
              </div>
            </div>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            {completed && (
              <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400 }}
                style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '4px 12px', borderRadius: 100, background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.25)', fontSize: 12, fontWeight: 700, color: '#059669' }}>
                <CheckCircle size={12} />+{game.xp} XP
              </motion.div>
            )}
            <button onClick={onClose}
              style={{ width: 32, height: 32, borderRadius: 10, background: 'rgba(148,163,184,0.1)', border: '1px solid rgba(148,163,184,0.2)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#64748b' }}>
              <X size={16} />
            </button>
          </div>
        </div>

        {/* game content */}
        <div style={{ padding: '22px 24px 28px' }}>
          {GameComp ? <GameComp onComplete={handleComplete} /> : <p style={{ color: '#64748b', textAlign: 'center' }}>Game coming soon!</p>}
        </div>
      </motion.div>
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════
   MAIN GAMES PAGE
═══════════════════════════════════════════════ */
export default function GamesPage() {
  const [activeGame, setActiveGame] = useState(null);
  const [completedIds, setCompletedIds] = useState([]);
  const [totalXp, setTotalXp] = useState(0);
  const [filter, setFilter] = useState('All');
  const categories = ['All', 'Calm', 'Focus', 'Positivity', 'Productivity', 'Self-Care', 'Mindfulness', 'Zen'];

  const handleXpEarn = (xp) => {
    setTotalXp(t => t + xp);
    if (activeGame) setCompletedIds(c => c.includes(activeGame.id) ? c : [...c, activeGame.id]);
  };

  const filtered = filter === 'All' ? GAMES : GAMES.filter(g => g.tag === filter);

  return (
    <div style={{ minHeight: '100vh', fontFamily: "'DM Sans',sans-serif", background: 'linear-gradient(160deg,#f0f9ff 0%,#e0f2fe 35%,#f0fdf4 70%,#f8fafc 100%)', position: 'relative', overflow: 'hidden' }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fraunces:ital,wght@0,700;1,600&display=swap');
        *{box-sizing:border-box;}
        @keyframes orbA{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-24px) scale(1.05)}}
        @keyframes orbB{0%,100%{transform:translateY(0)}50%{transform:translateY(18px)}}
        @keyframes pulseDot{0%,100%{opacity:1}50%{opacity:0.3}}
        @keyframes ringPulse{0%,100%{transform:scale(1);opacity:0.15}50%{transform:scale(1.08);opacity:0.08}}
        ::-webkit-scrollbar{width:4px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:rgba(14,165,233,0.3);border-radius:3px}
        .glass-card{background:rgba(255,255,255,0.78);border:1px solid rgba(14,165,233,0.13);border-radius:22px;backdrop-filter:blur(20px);box-shadow:0 6px 24px rgba(14,165,233,0.07),inset 0 1px 0 rgba(255,255,255,0.9);}
        .grad-text{background:linear-gradient(135deg,#0284c7,#0ea5e9,#10b981);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
        .eyebrow{font-size:11px;font-weight:700;letter-spacing:3px;text-transform:uppercase;color:#0ea5e9;margin-bottom:8px;}
      `}</style>

      {/* bg orbs */}
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', pointerEvents: 'none' }}>
        <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(14,165,233,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(14,165,233,0.04) 1px,transparent 1px)', backgroundSize: '52px 52px' }} />
        <div style={{ position: 'absolute', top: -120, left: -120, width: 500, height: 500, borderRadius: '50%', background: 'radial-gradient(circle,rgba(14,165,233,0.15),transparent 70%)', filter: 'blur(72px)', animation: 'orbA 11s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', bottom: 0, right: -80, width: 400, height: 400, borderRadius: '50%', background: 'radial-gradient(circle,rgba(16,185,129,0.12),transparent 70%)', filter: 'blur(64px)', animation: 'orbB 14s ease-in-out infinite' }} />
        <div style={{ position: 'absolute', top: '35%', left: '45%', width: 300, height: 300, borderRadius: '50%', background: 'radial-gradient(circle,rgba(139,92,246,0.1),transparent 70%)', filter: 'blur(56px)', animation: 'orbA 17s ease-in-out infinite reverse' }} />
      </div>

      <div style={{ maxWidth: 1280, margin: '0 auto', padding: '32px 28px 60px', position: 'relative', zIndex: 1 }}>

        {/* ── HERO HEADER ── */}
        <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20, marginBottom: 36 }}>
          <motion.div initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(2,132,199,0.08)', border: '1px solid rgba(2,132,199,0.18)', padding: '6px 16px', borderRadius: 100, fontSize: 12, fontWeight: 600, color: '#0369a1', marginBottom: 14 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981', display: 'inline-block', animation: 'pulseDot 2s ease-in-out infinite' }} />
              Mental Wellness Games
            </div>
            <h1 style={{ fontFamily: "'Fraunces',serif", fontSize: 'clamp(32px,4.5vw,52px)', fontWeight: 700, color: '#0c2a3a', lineHeight: 1.1, marginBottom: 10 }}>
              Play, Breathe &<br />
              <span style={{ background: 'linear-gradient(135deg,#0284c7,#0ea5e9,#10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>Refresh Your Mind</span>
            </h1>
            <p style={{ fontSize: 16, color: '#64748b', maxWidth: 480, lineHeight: 1.75 }}>
              Science-backed mini games designed to reduce anxiety, sharpen focus, and build lasting mental wellbeing.
            </p>
          </motion.div>

          {/* XP + progress card */}
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15, duration: 0.55 }}>
            <TiltCard>
              <div className="glass-card" style={{ padding: '20px 24px', minWidth: 200 }}>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: '#0ea5e9', marginBottom: 10 }}>Your Progress</div>
                <div style={{ display: 'flex', alignItems: 'baseline', gap: 6, marginBottom: 12 }}>
                  <span style={{ fontFamily: "'Fraunces',serif", fontSize: 32, fontWeight: 700, color: '#0c2a3a' }}>{totalXp}</span>
                  <span style={{ fontSize: 14, color: '#64748b', fontWeight: 600 }}>XP earned</span>
                </div>
                <div style={{ height: 4, borderRadius: 4, background: 'rgba(14,165,233,0.1)', marginBottom: 10, overflow: 'hidden' }}>
                  <motion.div animate={{ width: `${Math.min((totalXp / 200) * 100, 100)}%` }} transition={{ duration: 0.6 }}
                    style={{ height: '100%', background: 'linear-gradient(90deg,#0284c7,#10b981)', borderRadius: 4 }} />
                </div>
                <div style={{ fontSize: 12, color: '#94a3b8', fontWeight: 500 }}>
                  {completedIds.length}/{GAMES.length} games completed
                </div>
                <div style={{ display: 'flex', gap: 5, marginTop: 12, flexWrap: 'wrap' }}>
                  {GAMES.map(g => (
                    <div key={g.id} style={{ width: 10, height: 10, borderRadius: 3, background: completedIds.includes(g.id) ? g.accent : 'rgba(148,163,184,0.2)', transition: 'background 0.3s', title: g.title }} />
                  ))}
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>

        {/* ── CATEGORY FILTER ── */}
        <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.5 }}
          style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 28 }}>
          {categories.map(cat => (
            <button key={cat} onClick={() => setFilter(cat)}
              style={{ padding: '8px 18px', borderRadius: 100, fontWeight: 700, fontSize: 13, cursor: 'pointer', fontFamily: "'DM Sans',sans-serif", transition: 'all 0.2s', border: filter === cat ? '1.5px solid rgba(2,132,199,0.4)' : '1.5px solid rgba(14,165,233,0.15)', background: filter === cat ? 'linear-gradient(135deg,rgba(2,132,199,0.12),rgba(16,185,129,0.08))' : 'rgba(255,255,255,0.7)', color: filter === cat ? '#0284c7' : '#64748b', backdropFilter: 'blur(10px)' }}>
              {cat}
            </button>
          ))}
        </motion.div>

        {/* ── GAMES GRID ── */}
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill,minmax(280px,1fr))', gap: 20 }}>
          <AnimatePresence mode="popLayout">
            {filtered.map((game, idx) => {
              const isDone = completedIds.includes(game.id);
              return (
                <motion.div key={game.id}
                  initial={{ opacity: 0, y: 28, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ delay: idx * 0.07, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}>
                  <TiltCard onClick={() => setActiveGame(game)} style={{ height: '100%' }}>
                    <div style={{ background: 'rgba(255,255,255,0.82)', border: `1px solid ${isDone ? game.borderAccent : 'rgba(14,165,233,0.13)'}`, borderRadius: 22, padding: '26px 24px 22px', height: '100%', position: 'relative', overflow: 'hidden', backdropFilter: 'blur(20px)', boxShadow: isDone ? `0 8px 28px ${game.glow}` : '0 6px 24px rgba(14,165,233,0.07)', transition: 'all 0.3s', display: 'flex', flexDirection: 'column' }}>

                      {/* glow */}
                      <div style={{ position: 'absolute', width: 130, height: 130, borderRadius: '50%', background: game.glow, top: -35, right: -35, filter: 'blur(44px)', opacity: 0.4, pointerEvents: 'none' }} />
                      {/* sheen */}
                      <div className="sheen-inner" style={{ position: 'absolute', top: '-60%', left: '-60%', width: '60%', height: '200%', background: 'linear-gradient(105deg,transparent 40%,rgba(255,255,255,0.25) 50%,transparent 60%)', transform: 'skewX(-20deg)', pointerEvents: 'none', transition: 'left 0.55s ease' }} />

                      {/* completed stamp */}
                      {isDone && (
                        <div style={{ position: 'absolute', top: 14, right: 14, width: 28, height: 28, borderRadius: '50%', background: 'linear-gradient(135deg,#059669,#10b981)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(5,150,105,0.35)' }}>
                          <CheckCircle size={14} color="#fff" strokeWidth={2.5} />
                        </div>
                      )}

                      {/* icon + tag */}
                      <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
                        <div style={{ width: 52, height: 52, borderRadius: 16, background: `linear-gradient(135deg,${game.glow.replace('0.35', '0.9')},${game.accent})`, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: `0 6px 18px ${game.glow}`, flexShrink: 0 }}>
                          <game.icon size={24} color="#fff" strokeWidth={2} />
                        </div>
                        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 5 }}>
                          <span style={{ fontSize: 11, fontWeight: 700, padding: '4px 10px', borderRadius: 100, background: game.lightAccent, border: `1px solid ${game.borderAccent}`, color: game.accent }}>
                            {game.tag}
                          </span>
                          <span style={{ fontSize: 11, fontWeight: 600, color: '#94a3b8', display: 'flex', alignItems: 'center', gap: 3 }}>
                            <Clock size={10} />{game.duration}
                          </span>
                        </div>
                      </div>

                      {/* title + desc */}
                      <div style={{ flex: 1 }}>
                        <div style={{ fontSize: 18, fontWeight: 700, color: '#0c2a3a', marginBottom: 7, fontFamily: "'Fraunces',serif", lineHeight: 1.2 }}>{game.title}</div>
                        <p style={{ fontSize: 13, color: '#64748b', lineHeight: 1.65, marginBottom: 16 }}>{game.desc}</p>
                      </div>

                      {/* benefit + xp + cta */}
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <span style={{ fontSize: 12, color: '#64748b', fontWeight: 500 }}>💚 {game.benefit}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                          <span style={{ fontSize: 12, fontWeight: 700, color: game.accent }}>+{game.xp} XP</span>
                          <button style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '7px 14px', borderRadius: 10, border: 'none', background: `linear-gradient(135deg,${game.glow.replace('0.35','0.9')},${game.accent})`, color: '#fff', fontWeight: 700, fontSize: 12, cursor: 'pointer', boxShadow: `0 3px 10px ${game.glow}`, transition: 'all 0.2s', fontFamily: "'DM Sans',sans-serif" }}>
                            <Play size={11} />Play
                          </button>
                        </div>
                      </div>

                      {/* bottom line */}
                      <div style={{ marginTop: 14, height: 2, borderRadius: 2, background: `linear-gradient(90deg,${game.accent},transparent)`, opacity: isDone ? 1 : 0.4 }} />
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* ── WELLNESS TIP BAND ── */}
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6, delay: 0.1 }}
          style={{ marginTop: 40, borderRadius: 24, overflow: 'hidden', background: 'linear-gradient(135deg,#0369a1 0%,#0284c7 40%,#0891b2 70%,#059669 100%)', position: 'relative' }}>
          <div style={{ position: 'absolute', right: 20, top: '50%', transform: 'translateY(-50%)', fontSize: 90, color: 'rgba(255,255,255,0.05)', fontWeight: 900, lineHeight: 1, pointerEvents: 'none', userSelect: 'none' }}>✚</div>
          <div style={{ position: 'relative', zIndex: 1, padding: '28px 36px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 20 }}>
            <div>
              <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3, textTransform: 'uppercase', color: 'rgba(186,230,253,0.9)', marginBottom: 6 }}>Science Says</div>
              <h3 style={{ fontFamily: "'Fraunces',serif", fontSize: 20, fontWeight: 700, color: '#fff', marginBottom: 6 }}>10 minutes of play reduces cortisol by 12%</h3>
              <p style={{ color: 'rgba(186,230,253,0.8)', fontSize: 14 }}>Regular mindfulness games train your nervous system to respond — not react.</p>
            </div>
            <div style={{ display: 'flex', gap: 10 }}>
              {GAMES.slice(0, 3).map(g => (
                <button key={g.id} onClick={() => setActiveGame(g)}
                  style={{ padding: '10px 18px', borderRadius: 12, background: 'rgba(255,255,255,0.13)', color: '#fff', fontWeight: 600, fontSize: 13, border: '1.5px solid rgba(255,255,255,0.25)', cursor: 'pointer', backdropFilter: 'blur(10px)', transition: 'all 0.2s', fontFamily: "'DM Sans',sans-serif" }}
                  onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.22)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.13)'}>
                  {g.emoji} {g.title.split(' ')[0]}
                </button>
              ))}
            </div>
          </div>
        </motion.div>
      </div>

      {/* ── GAME MODAL ── */}
      <AnimatePresence>
        {activeGame && (
          <GameModal game={activeGame} onClose={() => setActiveGame(null)} onXpEarn={handleXpEarn} />
        )}
      </AnimatePresence>
    </div>
  );
}