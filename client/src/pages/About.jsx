import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Brain, Heart, Shield, Users, Award, Globe, ArrowRight, Sparkles, CheckCircle, Star } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/* ─────────────────────────── DATA ─────────────────────────── */
const team = [
  { name: 'Dr. Priya Sharma', role: 'Chief Medical Officer', emoji: '👩‍⚕️', bg: 'from-sky-400 to-cyan-500', expertise: 'Psychiatry & AI Ethics' },
  { name: 'Arjun Mehta', role: 'CEO & Co-Founder', emoji: '👨‍💼', bg: 'from-blue-400 to-indigo-500', expertise: 'HealthTech & Product' },
  { name: 'Dr. Ananya Singh', role: 'Head of Psychology', emoji: '🧠', bg: 'from-emerald-400 to-teal-500', expertise: 'Clinical Psychology' },
  { name: 'Rohan Gupta', role: 'CTO', emoji: '👨‍💻', bg: 'from-violet-400 to-purple-500', expertise: 'AI & Infrastructure' },
];

const values = [
  { icon: Heart, gradient: 'from-pink-400 to-rose-500', glow: 'rgba(244,114,182,0.3)', title: 'Compassion First', desc: 'Every feature, every interaction is designed with empathy for those seeking mental health support.' },
  { icon: Shield, gradient: 'from-sky-400 to-cyan-500', glow: 'rgba(14,165,233,0.3)', title: 'Privacy & Safety', desc: 'Bank-grade encryption and HIPAA-compliant infrastructure keep your data completely secure.' },
  { icon: Globe, gradient: 'from-emerald-400 to-teal-500', glow: 'rgba(16,185,129,0.3)', title: 'Accessible to All', desc: 'Mental health support should be available to everyone, regardless of location or income.' },
  { icon: Award, gradient: 'from-amber-400 to-orange-500', glow: 'rgba(251,191,36,0.3)', title: 'Clinical Excellence', desc: 'All therapists are licensed professionals verified through a rigorous vetting process.' },
];

const stats = [
  { num: '10K+', label: 'Active Users', icon: '👥' },
  { num: '500+', label: 'Licensed Therapists', icon: '👩‍⚕️' },
  { num: '4.9★', label: 'Average Rating', icon: '⭐' },
  { num: '200+', label: 'Partner Hospitals', icon: '🏥' },
  { num: '24/7', label: 'AI Availability', icon: '🤖' },
  { num: '98%', label: 'Satisfaction Rate', icon: '💚' },
];

const milestones = [
  { year: '2022', title: 'Founded', desc: 'MindfulAI was born from a vision to democratize mental healthcare across India.' },
  { year: '2023', title: 'First 1,000 Users', desc: 'Launched AI Chat and Mood Tracking — reached 1,000 users within 3 months.' },
  { year: '2024', title: 'Clinical Partnership', desc: 'Partnered with 200+ hospitals and onboarded 500+ licensed therapists nationally.' },
  { year: '2025', title: '10K Community', desc: 'Crossed 10,000 active users with a 4.9★ rating and expanded to 15 Indian cities.' },
];

/* ─────────────────────────── BG SHAPES ─────────────────────── */
function BgShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0"
        style={{ backgroundImage: 'linear-gradient(rgba(14,165,233,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(14,165,233,0.04) 1px,transparent 1px)', backgroundSize: '52px 52px' }} />
      <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full"
        style={{ background: 'radial-gradient(circle,rgba(14,165,233,0.2),transparent 70%)', filter: 'blur(70px)', animation: 'orbA 10s ease-in-out infinite' }} />
      <div className="absolute top-1/2 -right-20 w-80 h-80 rounded-full"
        style={{ background: 'radial-gradient(circle,rgba(16,185,129,0.15),transparent 70%)', filter: 'blur(60px)', animation: 'orbB 13s ease-in-out infinite' }} />
      <div className="absolute bottom-0 left-1/3 w-72 h-72 rounded-full"
        style={{ background: 'radial-gradient(circle,rgba(139,92,246,0.12),transparent 70%)', filter: 'blur(55px)', animation: 'orbA 16s ease-in-out infinite reverse' }} />
      <style>{`
        @keyframes orbA{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-28px) scale(1.07)}}
        @keyframes orbB{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(22px) scale(0.94)}}
        @keyframes pulseDot{0%,100%{opacity:1}50%{opacity:0.35}}
        @keyframes floatY{0%,100%{transform:translateY(0)}50%{transform:translateY(-10px)}}
        @keyframes timelinePulse{0%,100%{box-shadow:0 0 0 0 rgba(14,165,233,0.4)}70%{box-shadow:0 0 0 10px rgba(14,165,233,0)}}
      `}</style>
    </div>
  );
}

/* ─────────────────────────── TILT CARD ─────────────────────── */
function TiltCard({ children, className = '' }) {
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    const rx = -(((e.clientY - r.top) / r.height) - 0.5) * 14;
    const ry = (((e.clientX - r.left) / r.width) - 0.5) * 14;
    setTilt({ rx, ry });
  };
  const leave = () => setTilt({ rx: 0, ry: 0 });
  return (
    <div onMouseMove={move} onMouseLeave={leave} className={className}
      style={{ transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) scale3d(${tilt.rx || tilt.ry ? 1.02 : 1},${tilt.rx || tilt.ry ? 1.02 : 1},1)`, transition: 'transform 0.15s ease', transformStyle: 'preserve-3d' }}>
      {children}
    </div>
  );
}

/* ─────────────────────────── MAIN ─────────────────────────── */
const About = () => {
  const navigate = useNavigate();

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-60px' },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  });

  const stagger = {
    initial: {},
    whileInView: { transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
    viewport: { once: true, margin: '-50px' },
  };
  const child = {
    initial: { opacity: 0, y: 36, scale: 0.97 },
    whileInView: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
  };

  return (
    <div className="min-h-screen relative overflow-hidden"
      style={{ fontFamily: "'DM Sans',sans-serif", background: 'linear-gradient(160deg,#f0f9ff 0%,#e0f2fe 35%,#f0fdf4 70%,#f8fafc 100%)' }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fraunces:ital,wght@0,700;1,600&display=swap');
        .glass-card{background:rgba(255,255,255,0.78);border:1px solid rgba(14,165,233,0.13);border-radius:24px;backdrop-filter:blur(20px);box-shadow:0 8px 32px rgba(14,165,233,0.08),inset 0 1px 0 rgba(255,255,255,0.9);}
        .glass-card:hover{box-shadow:0 16px 48px rgba(14,165,233,0.14),inset 0 1px 0 rgba(255,255,255,0.95);}
        .grad-text{background:linear-gradient(135deg,#0284c7,#0ea5e9,#10b981);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
        .eyebrow{font-size:11px;font-weight:700;letter-spacing:3.5px;text-transform:uppercase;color:#0ea5e9;margin-bottom:10px;}
        .hero-chip{display:inline-flex;align-items:center;gap:8px;background:rgba(2,132,199,0.08);border:1px solid rgba(2,132,199,0.2);padding:8px 18px;border-radius:100px;font-size:13px;font-weight:600;color:#0369a1;}
        .btn-primary{display:inline-flex;align-items:center;gap:8px;padding:14px 30px;border-radius:13px;background:linear-gradient(135deg,#0284c7,#0ea5e9 60%,#38bdf8);color:#fff;font-weight:700;font-size:15px;border:none;cursor:pointer;box-shadow:0 4px 20px rgba(2,132,199,0.38);transition:all 0.25s;}
        .btn-primary:hover{transform:translateY(-3px) scale(1.02);box-shadow:0 8px 32px rgba(2,132,199,0.5);}
        .btn-secondary{display:inline-flex;align-items:center;gap:8px;padding:14px 30px;border-radius:13px;background:rgba(255,255,255,0.82);color:#0369a1;font-weight:600;font-size:15px;border:1.5px solid rgba(2,132,199,0.22);cursor:pointer;backdrop-filter:blur(10px);transition:all 0.25s;}
        .btn-secondary:hover{background:rgba(2,132,199,0.08);transform:translateY(-3px);}
        .timeline-dot{width:14px;height:14px;border-radius:50%;background:linear-gradient(135deg,#0284c7,#10b981);flex-shrink:0;animation:timelinePulse 2.5s ease-in-out infinite;margin-top:4px;}
        .sheen{position:relative;overflow:hidden;}
        .sheen::after{content:'';position:absolute;top:-60%;left:-60%;width:60%;height:200%;background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,0.3) 50%,transparent 60%);transform:skewX(-20deg);transition:left 0.55s ease;pointer-events:none;}
        .sheen:hover::after{left:130%;}
      `}</style>

      <BgShapes />

      {/* ══════════ HERO ══════════ */}
      <section className="relative z-10 pt-28 pb-20 px-6 text-center">
        <motion.div {...fadeUp(0)}>
          <div className="hero-chip mb-5">
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#10b981', display: 'inline-block', animation: 'pulseDot 2s ease-in-out infinite' }} />
            Our Story & Mission
          </div>
        </motion.div>
        <motion.h1 {...fadeUp(0.1)} style={{ fontFamily: "'Fraunces',serif" }}
          className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight mb-5">
          We're on a Mission to Make<br />
          <span className="grad-text">Mental Healthcare</span> Accessible
        </motion.h1>
        <motion.p {...fadeUp(0.2)} className="text-slate-500 max-w-2xl mx-auto text-lg leading-relaxed mb-10">
          MindfulAI was built by a team of doctors, engineers and mental health advocates who believe that quality care shouldn't be a privilege. We're changing that — one conversation at a time.
        </motion.p>
        <motion.div {...fadeUp(0.3)} className="flex gap-4 justify-center flex-wrap">
          <button className="btn-primary" onClick={() => navigate('/register')}>Get Started <ArrowRight size={16} /></button>
          <button className="btn-secondary" onClick={() => navigate('/features')}>Explore Features</button>
        </motion.div>
      </section>

      {/* ══════════ STATS STRIP ══════════ */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-20">
        <motion.div {...stagger} className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {stats.map((s, i) => (
            <motion.div key={i} {...child}>
              <TiltCard>
                <div className="glass-card text-center p-5 sheen">
                  <div className="text-2xl mb-1">{s.icon}</div>
                  <div style={{ fontFamily: "'Fraunces',serif", fontSize: 22, fontWeight: 700, color: '#0c2a3a' }}>{s.num}</div>
                  <div className="text-xs text-slate-400 font-medium mt-0.5">{s.label}</div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ══════════ STORY SPLIT ══════════ */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <div className="grid md:grid-cols-2 gap-10 items-center">
          {/* left text */}
          <motion.div {...fadeUp(0)}>
            <div className="eyebrow">Who We Are</div>
            <h2 style={{ fontFamily: "'Fraunces',serif" }} className="text-4xl font-bold text-slate-900 mb-5 leading-tight">
              Built by Clinicians,<br /><span className="grad-text">Powered by AI</span>
            </h2>
            <p className="text-slate-500 leading-relaxed mb-5 text-base">
              MindfulAI was founded in 2022 by a multidisciplinary team of psychiatrists, psychologists, and AI engineers. We saw firsthand how inaccessible mental healthcare was — long wait times, high costs, social stigma.
            </p>
            <p className="text-slate-500 leading-relaxed mb-8 text-base">
              We built a platform that combines the warmth of human therapy with the availability of AI — so that no one ever has to face their struggles alone, at any hour, from anywhere in India.
            </p>
            <div className="flex flex-col gap-3">
              {['HIPAA-compliant & end-to-end encrypted', 'All therapists are licensed & verified', 'AI trained on clinical-grade mental health data', 'Available in 8 Indian languages'].map((pt, i) => (
                <div key={i} className="flex items-center gap-3">
                  <CheckCircle size={18} className="text-emerald-500 flex-shrink-0" />
                  <span className="text-slate-600 text-sm font-medium">{pt}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* right visual card */}
          <motion.div {...fadeUp(0.15)}>
            <TiltCard>
              <div className="glass-card p-8 relative overflow-hidden">
                <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full pointer-events-none"
                  style={{ background: 'radial-gradient(circle,rgba(14,165,233,0.2),transparent 70%)', filter: 'blur(30px)' }} />
                {/* big brain icon */}
                <div className="w-16 h-16 rounded-2xl mb-6 flex items-center justify-center"
                  style={{ background: 'linear-gradient(135deg,#0284c7,#0ea5e9 60%,#10b981)', boxShadow: '0 8px 24px rgba(2,132,199,0.4)' }}>
                  <Brain size={30} color="#fff" strokeWidth={2} />
                </div>
                <h3 style={{ fontFamily: "'Fraunces',serif" }} className="text-2xl font-bold text-slate-900 mb-3">Our Approach</h3>
                <p className="text-slate-500 text-sm leading-relaxed mb-6">We blend evidence-based clinical psychology with modern AI to deliver personalised, scalable mental health support.</p>

                {/* mini progress bars */}
                {[['AI Accuracy', 94], ['Therapist Match Rate', 97], ['User Satisfaction', 98]].map(([label, val]) => (
                  <div key={label} className="mb-4">
                    <div className="flex justify-between mb-1">
                      <span className="text-xs font-600 text-slate-600">{label}</span>
                      <span className="text-xs font-bold text-sky-600">{val}%</span>
                    </div>
                    <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
                      <motion.div className="h-full rounded-full"
                        style={{ background: 'linear-gradient(90deg,#0284c7,#10b981)' }}
                        initial={{ width: 0 }} whileInView={{ width: `${val}%` }}
                        viewport={{ once: true }} transition={{ duration: 1, delay: 0.3, ease: 'easeOut' }} />
                    </div>
                  </div>
                ))}

                {/* availability badge */}
                <div className="flex items-center gap-2 mt-6 px-4 py-2.5 rounded-xl w-fit"
                  style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.18)' }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981', display: 'inline-block', animation: 'pulseDot 2s ease-in-out infinite', flexShrink: 0 }} />
                  <span className="text-xs font-bold text-emerald-700">24/7 AI Support Active</span>
                </div>
              </div>
            </TiltCard>
          </motion.div>
        </div>
      </section>

      {/* ══════════ VALUES ══════════ */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <motion.div {...fadeUp(0)} className="text-center mb-12">
          <div className="eyebrow">Our Values</div>
          <h2 style={{ fontFamily: "'Fraunces',serif" }} className="text-4xl font-bold text-slate-900">
            What We <span className="grad-text">Stand For</span>
          </h2>
        </motion.div>
        <motion.div {...stagger} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((v, i) => (
            <motion.div key={i} {...child}>
              <TiltCard className="h-full">
                <div className="glass-card p-7 h-full relative overflow-hidden sheen">
                  <div className="absolute -top-8 -right-8 w-28 h-28 rounded-full pointer-events-none"
                    style={{ background: v.glow, filter: 'blur(36px)', opacity: 0.5 }} />
                  <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${v.gradient} flex items-center justify-center mb-5`}
                    style={{ boxShadow: `0 6px 18px ${v.glow}` }}>
                    <v.icon size={22} color="#fff" strokeWidth={2} />
                  </div>
                  <h3 className="text-lg font-bold text-slate-900 mb-2">{v.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{v.desc}</p>
                  <div className={`mt-5 h-0.5 w-10 rounded-full bg-gradient-to-r ${v.gradient}`} />
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ══════════ TEAM ══════════ */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <motion.div {...fadeUp(0)} className="text-center mb-12">
          <div className="eyebrow">Our Team</div>
          <h2 style={{ fontFamily: "'Fraunces',serif" }} className="text-4xl font-bold text-slate-900">
            The People Behind <span className="grad-text">MindfulAI</span>
          </h2>
          <p className="text-slate-500 mt-3 text-base max-w-xl mx-auto">A passionate team of clinicians, technologists, and advocates united by one goal.</p>
        </motion.div>
        <motion.div {...stagger} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {team.map((t, i) => (
            <motion.div key={i} {...child}>
              <TiltCard className="h-full">
                <div className="glass-card p-7 text-center h-full relative overflow-hidden sheen">
                  <div className="absolute inset-0 pointer-events-none rounded-3xl"
                    style={{ background: 'linear-gradient(135deg,rgba(14,165,233,0.04) 0%,rgba(16,185,129,0.03) 100%)' }} />
                  {/* avatar */}
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${t.bg} flex items-center justify-center text-3xl mx-auto mb-4 relative`}
                    style={{ boxShadow: '0 8px 24px rgba(2,132,199,0.25)' }}>
                    {t.emoji}
                    <span className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-emerald-400 border-2 border-white flex items-center justify-center text-xs">✓</span>
                  </div>
                  <h3 className="text-base font-bold text-slate-900 mb-1">{t.name}</h3>
                  <div className="text-xs font-semibold text-sky-600 mb-2">{t.role}</div>
                  <div className="text-xs text-slate-400 px-3 py-1.5 rounded-full inline-block"
                    style={{ background: 'rgba(14,165,233,0.07)', border: '1px solid rgba(14,165,233,0.12)' }}>
                    {t.expertise}
                  </div>
                  <div className="flex justify-center gap-1 mt-4">
                    {[...Array(5)].map((_, j) => <Star key={j} size={11} className="text-amber-400 fill-amber-400" />)}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </motion.div>
      </section>

      {/* ══════════ TIMELINE ══════════ */}
      <section className="relative z-10 max-w-4xl mx-auto px-6 pb-24">
        <motion.div {...fadeUp(0)} className="text-center mb-12">
          <div className="eyebrow">Our Journey</div>
          <h2 style={{ fontFamily: "'Fraunces',serif" }} className="text-4xl font-bold text-slate-900">
            How We <span className="grad-text">Got Here</span>
          </h2>
        </motion.div>
        <div className="relative">
          {/* vertical line */}
          <div className="absolute left-[22px] top-2 bottom-2 w-0.5 rounded-full"
            style={{ background: 'linear-gradient(to bottom,#0284c7,#10b981)' }} />
          <div className="flex flex-col gap-8 pl-14">
            {milestones.map((m, i) => (
              <motion.div key={i} {...fadeUp(i * 0.1)}>
                <div className="glass-card p-6 relative sheen">
                  {/* dot */}
                  <div className="timeline-dot absolute -left-[46px] top-6" />
                  {/* year badge */}
                  <span className="text-xs font-bold px-3 py-1 rounded-full mb-3 inline-block"
                    style={{ background: 'linear-gradient(135deg,rgba(2,132,199,0.1),rgba(16,185,129,0.08))', border: '1px solid rgba(14,165,233,0.2)', color: '#0369a1' }}>
                    {m.year}
                  </span>
                  <h3 className="text-lg font-bold text-slate-900 mb-1">{m.title}</h3>
                  <p className="text-slate-500 text-sm leading-relaxed">{m.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════ CTA BAND ══════════ */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-28">
        <motion.div {...fadeUp(0)}>
          <div className="rounded-3xl overflow-hidden relative"
            style={{ background: 'linear-gradient(135deg,#0369a1 0%,#0284c7 40%,#0891b2 70%,#059669 100%)' }}>
            <div className="absolute right-10 top-1/2 -translate-y-1/2 text-9xl font-black pointer-events-none select-none"
              style={{ color: 'rgba(255,255,255,0.05)', lineHeight: 1 }}>✚</div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 px-10 py-12">
              <div>
                <div className="text-xs font-bold tracking-widest uppercase text-sky-200 mb-2">Join Us Today</div>
                <h3 style={{ fontFamily: "'Fraunces',serif" }} className="text-3xl font-bold text-white leading-tight mb-2">
                  Start Your Wellness<br />Journey With Us
                </h3>
                <p className="text-sky-100 text-sm max-w-md">
                  Join 10,000+ users across India who've already transformed their mental health with MindfulAI.
                </p>
              </div>
              <div className="flex gap-3 flex-wrap">
                <button onClick={() => navigate('/register')}
                  className="px-8 py-4 rounded-xl font-bold text-base bg-white text-sky-700 shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-200 flex items-center gap-2">
                  Get Started Free <ArrowRight size={16} />
                </button>
                <button onClick={() => navigate('/features')}
                  className="px-8 py-4 rounded-xl font-semibold text-base text-white border border-white/30 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-200">
                  View Features
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default About;