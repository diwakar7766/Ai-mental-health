import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, MessageCircle, Video, ArrowRight, CheckCircle } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

/* ─────────────── DATA ─────────────── */
const contactCards = [
  {
    icon: Mail, gradient: 'from-sky-400 to-cyan-500', glow: 'rgba(14,165,233,0.3)',
    title: 'Email Us', subtitle: 'We reply within 2 hours',
    value: 'support@mindfulai.com', href: 'mailto:support@mindfulai.com',
  },
  {
    icon: Phone, gradient: 'from-emerald-400 to-teal-500', glow: 'rgba(16,185,129,0.3)',
    title: 'Call Us', subtitle: 'Mon–Sat, 9AM–8PM IST',
    value: '+1 (234) 567-890', href: 'tel:+1234567890',
  },
  {
    icon: MapPin, gradient: 'from-violet-400 to-purple-500', glow: 'rgba(139,92,246,0.3)',
    title: 'Visit Us', subtitle: 'Our headquarters',
    value: 'San Francisco, CA 94105', href: '#',
  },
  {
    icon: Clock, gradient: 'from-amber-400 to-orange-500', glow: 'rgba(251,191,36,0.3)',
    title: 'AI Support', subtitle: 'Always available',
    value: '24 / 7 / 365', href: '/dashboard',
  },
];

const faqs = [
  { q: 'Is my data private and secure?', a: 'Yes — all conversations are end-to-end encrypted and stored on HIPAA-compliant servers. We never share your data with third parties.' },
  { q: 'How quickly can I connect with a therapist?', a: 'Most users are matched with a licensed therapist within 24 hours. For urgent needs, our AI is available immediately.' },
  { q: 'Is MindfulAI free to use?', a: 'Core features including AI Chat, Mood Tracking, and Video Therapy are completely free. Premium features are available on our paid plan.' },
  { q: 'Are the therapists licensed?', a: 'Every therapist on our platform is fully licensed and goes through a rigorous 3-step verification before joining.' },
];

/* ─────────────── BG SHAPES ─────────────── */
function BgShapes() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute inset-0"
        style={{ backgroundImage: 'linear-gradient(rgba(14,165,233,0.04) 1px,transparent 1px),linear-gradient(90deg,rgba(14,165,233,0.04) 1px,transparent 1px)', backgroundSize: '52px 52px' }} />
      <div className="absolute -top-40 -left-40 w-[500px] h-[500px] rounded-full"
        style={{ background: 'radial-gradient(circle,rgba(14,165,233,0.18),transparent 70%)', filter: 'blur(72px)', animation: 'orbA 10s ease-in-out infinite' }} />
      <div className="absolute top-1/3 -right-28 w-96 h-96 rounded-full"
        style={{ background: 'radial-gradient(circle,rgba(16,185,129,0.14),transparent 70%)', filter: 'blur(64px)', animation: 'orbB 14s ease-in-out infinite' }} />
      <div className="absolute bottom-0 left-1/3 w-80 h-80 rounded-full"
        style={{ background: 'radial-gradient(circle,rgba(139,92,246,0.11),transparent 70%)', filter: 'blur(56px)', animation: 'orbA 17s ease-in-out infinite reverse' }} />
      <style>{`
        @keyframes orbA{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-28px) scale(1.07)}}
        @keyframes orbB{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(22px) scale(0.93)}}
        @keyframes pulseDot{0%,100%{opacity:1}50%{opacity:0.3}}
        @keyframes shake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-4px)}40%,80%{transform:translateX(4px)}}
        @keyframes checkPop{0%{transform:scale(0)}80%{transform:scale(1.2)}100%{transform:scale(1)}}
      `}</style>
    </div>
  );
}

/* ─────────────── TILT CARD ─────────────── */
function TiltCard({ children, className = '' }) {
  const [t, setT] = useState({ rx: 0, ry: 0 });
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    setT({ rx: -(((e.clientY - r.top) / r.height) - 0.5) * 12, ry: (((e.clientX - r.left) / r.width) - 0.5) * 12 });
  };
  const leave = () => setT({ rx: 0, ry: 0 });
  return (
    <div onMouseMove={move} onMouseLeave={leave} className={className}
      style={{ transform: `perspective(900px) rotateX(${t.rx}deg) rotateY(${t.ry}deg) scale3d(${t.rx||t.ry?1.02:1},${t.rx||t.ry?1.02:1},1)`, transition: 'transform 0.15s ease', transformStyle: 'preserve-3d' }}>
      {children}
    </div>
  );
}

/* ─────────────── FORM INPUT ─────────────── */
function Field({ label, type = 'text', name, value, onChange, placeholder, required, rows }) {
  const [focused, setFocused] = useState(false);
  const base = {
    width: '100%', padding: '13px 16px', borderRadius: 13, fontSize: 14,
    background: focused ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.7)',
    border: `1.5px solid ${focused ? 'rgba(2,132,199,0.45)' : 'rgba(14,165,233,0.15)'}`,
    color: '#0c2a3a', outline: 'none', transition: 'all 0.2s',
    fontFamily: "'DM Sans',sans-serif",
    boxShadow: focused ? '0 0 0 3px rgba(2,132,199,0.08)' : 'none',
    resize: rows ? 'vertical' : undefined,
  };
  const props = { name, value, onChange, placeholder, required, style: base, onFocus: () => setFocused(true), onBlur: () => setFocused(false) };
  return (
    <div>
      <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#0369a1', marginBottom: 6, letterSpacing: 0.5 }}>{label}{required && ' *'}</label>
      {rows ? <textarea rows={rows} {...props} /> : <input type={type} {...props} />}
    </div>
  );
}

/* ─────────────── FAQ ITEM ─────────────── */
function FaqItem({ q, a, idx }) {
  const [open, setOpen] = useState(false);
  return (
    <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }} transition={{ delay: idx * 0.08, duration: 0.5 }}>
      <div className="glass-card mb-3 overflow-hidden"
        style={{ cursor: 'pointer' }} onClick={() => setOpen(o => !o)}>
        <div className="flex items-center justify-between p-5 gap-4">
          <span style={{ fontWeight: 600, fontSize: 15, color: '#0c2a3a' }}>{q}</span>
          <span style={{ width: 28, height: 28, borderRadius: 8, background: open ? 'linear-gradient(135deg,#0284c7,#10b981)' : 'rgba(14,165,233,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, transition: 'all 0.3s', color: open ? '#fff' : '#0369a1', fontWeight: 700, fontSize: 18 }}>
            {open ? '−' : '+'}
          </span>
        </div>
        <motion.div initial={false} animate={{ height: open ? 'auto' : 0, opacity: open ? 1 : 0 }}
          transition={{ duration: 0.3 }} style={{ overflow: 'hidden' }}>
          <p style={{ padding: '0 20px 18px', fontSize: 14, color: '#475569', lineHeight: 1.75 }}>{a}</p>
        </motion.div>
      </div>
    </motion.div>
  );
}

/* ─────────────── MAIN ─────────────── */
export default function Contact() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: '', email: '', subject: '', category: 'general', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState({});

  const onChange = (e) => setForm(f => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    const e = {};
    if (!form.name.trim()) e.name = true;
    if (!form.email.trim() || !/\S+@\S+\.\S+/.test(form.email)) e.email = true;
    if (!form.message.trim()) e.message = true;
    setErrors(e);
    return !Object.keys(e).length;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    await new Promise(r => setTimeout(r, 1400));
    setLoading(false);
    setSubmitted(true);
  };

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-50px' },
    transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
  });

  return (
    <div className="min-h-screen relative overflow-hidden"
      style={{ fontFamily: "'DM Sans',sans-serif", background: 'linear-gradient(160deg,#f0f9ff 0%,#e0f2fe 35%,#f0fdf4 70%,#f8fafc 100%)' }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fraunces:ital,wght@0,700;1,600&display=swap');
        *{box-sizing:border-box;}
        .glass-card{background:rgba(255,255,255,0.78);border:1px solid rgba(14,165,233,0.13);border-radius:24px;backdrop-filter:blur(20px);box-shadow:0 8px 32px rgba(14,165,233,0.08),inset 0 1px 0 rgba(255,255,255,0.9);transition:box-shadow 0.3s;}
        .glass-card:hover{box-shadow:0 16px 48px rgba(14,165,233,0.13),inset 0 1px 0 rgba(255,255,255,0.95);}
        .grad-text{background:linear-gradient(135deg,#0284c7,#0ea5e9,#10b981);-webkit-background-clip:text;-webkit-text-fill-color:transparent;background-clip:text;}
        .eyebrow{font-size:11px;font-weight:700;letter-spacing:3.5px;text-transform:uppercase;color:#0ea5e9;margin-bottom:10px;}
        .hero-chip{display:inline-flex;align-items:center;gap:8px;background:rgba(2,132,199,0.08);border:1px solid rgba(2,132,199,0.2);padding:8px 18px;border-radius:100px;font-size:13px;font-weight:600;color:#0369a1;}
        .btn-primary{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:14px 32px;border-radius:13px;background:linear-gradient(135deg,#0284c7,#0ea5e9 60%,#38bdf8);color:#fff;font-weight:700;font-size:15px;border:none;cursor:pointer;box-shadow:0 4px 20px rgba(2,132,199,0.38);transition:all 0.25s;width:100%;font-family:'DM Sans',sans-serif;}
        .btn-primary:hover{transform:translateY(-2px);box-shadow:0 8px 30px rgba(2,132,199,0.5);}
        .btn-primary:disabled{opacity:0.7;cursor:not-allowed;transform:none;}
        .sheen{position:relative;overflow:hidden;}
        .sheen::after{content:'';position:absolute;top:-60%;left:-60%;width:60%;height:200%;background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,0.3) 50%,transparent 60%);transform:skewX(-20deg);transition:left 0.55s ease;pointer-events:none;}
        .sheen:hover::after{left:130%;}
        .contact-info-card{cursor:pointer;text-decoration:none;display:block;}
        select{appearance:none;-webkit-appearance:none;}
      `}</style>

      <BgShapes />

      {/* ══════════ HERO ══════════ */}
      <section className="relative z-10 pt-28 pb-16 px-6 text-center">
        <motion.div initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
          <div className="hero-chip mb-5">
            <span style={{ width: 7, height: 7, borderRadius: '50%', background: '#10b981', display: 'inline-block', animation: 'pulseDot 2s ease-in-out infinite' }} />
            We're Here For You
          </div>
        </motion.div>
        <motion.h1 initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: 0.1 }}
          style={{ fontFamily: "'Fraunces',serif" }}
          className="text-5xl md:text-6xl font-bold text-slate-900 leading-tight mb-5">
          Get In <span className="grad-text">Touch</span> With Us
        </motion.h1>
        <motion.p initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.55, delay: 0.2 }}
          className="text-slate-500 max-w-xl mx-auto text-lg leading-relaxed">
          Whether you have a question, need support, or want to partner with us — our team is ready to help.
        </motion.p>
      </section>

      {/* ══════════ CONTACT INFO CARDS ══════════ */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {contactCards.map((c, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 + i * 0.09, duration: 0.55, ease: [0.22, 1, 0.36, 1] }}>
              <TiltCard>
                <a href={c.href} className="contact-info-card glass-card p-6 sheen">
                  <div className="absolute -top-8 -right-8 w-24 h-24 rounded-full pointer-events-none"
                    style={{ background: c.glow, filter: 'blur(32px)', opacity: 0.5 }} />
                  <div className={`w-11 h-11 rounded-xl bg-gradient-to-br ${c.gradient} flex items-center justify-center mb-4`}
                    style={{ boxShadow: `0 6px 16px ${c.glow}` }}>
                    <c.icon size={20} color="#fff" strokeWidth={2.2} />
                  </div>
                  <div style={{ fontSize: 15, fontWeight: 700, color: '#0c2a3a', marginBottom: 3 }}>{c.title}</div>
                  <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 500, marginBottom: 10 }}>{c.subtitle}</div>
                  <div style={{ fontSize: 13, fontWeight: 600, color: '#0369a1' }}>{c.value}</div>
                  <div style={{ marginTop: 14, width: 36, height: 2.5, borderRadius: 2, background: `linear-gradient(90deg,${c.glow.replace('0.3','0.9')},transparent)` }} />
                </a>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══════════ FORM + SIDEBAR ══════════ */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-24">
        <div className="grid lg:grid-cols-5 gap-8 items-start">

          {/* ── FORM (3 cols) ── */}
          <motion.div {...fadeUp(0)} className="lg:col-span-3">
            <TiltCard>
              <div className="glass-card p-8 relative overflow-hidden">
                <div className="absolute -top-16 -right-16 w-48 h-48 rounded-full pointer-events-none"
                  style={{ background: 'radial-gradient(circle,rgba(14,165,233,0.12),transparent 70%)', filter: 'blur(36px)' }} />

                {submitted ? (
                  /* success state */
                  <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="text-center py-10">
                    <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg,#0284c7,#10b981)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', boxShadow: '0 8px 28px rgba(2,132,199,0.4)', animation: 'checkPop 0.5s ease' }}>
                      <CheckCircle size={34} color="#fff" strokeWidth={2.5} />
                    </div>
                    <h3 style={{ fontFamily: "'Fraunces',serif", fontSize: 26, fontWeight: 700, color: '#0c2a3a', marginBottom: 10 }}>Message Sent! 💙</h3>
                    <p style={{ color: '#64748b', fontSize: 15, lineHeight: 1.7, marginBottom: 24 }}>
                      Thank you for reaching out. Our team will get back to you within 2 hours.
                    </p>
                    <button className="btn-primary" style={{ width: 'auto', padding: '12px 28px' }}
                      onClick={() => { setSubmitted(false); setForm({ name:'', email:'', subject:'', category:'general', message:'' }); }}>
                      Send Another Message
                    </button>
                  </motion.div>
                ) : (
                  <>
                    <div className="eyebrow">Send a Message</div>
                    <h2 style={{ fontFamily: "'Fraunces',serif", fontSize: 28, fontWeight: 700, color: '#0c2a3a', marginBottom: 24 }}>
                      How Can We Help?
                    </h2>

                    <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
                      {/* name + email row */}
                      <div className="grid sm:grid-cols-2 gap-4">
                        <div>
                          <Field label="Full Name" name="name" value={form.name} onChange={onChange} placeholder="Your name" required />
                          {errors.name && <p style={{ color: '#ef4444', fontSize: 11, marginTop: 4 }}>Please enter your name</p>}
                        </div>
                        <div>
                          <Field label="Email Address" type="email" name="email" value={form.email} onChange={onChange} placeholder="you@email.com" required />
                          {errors.email && <p style={{ color: '#ef4444', fontSize: 11, marginTop: 4 }}>Please enter a valid email</p>}
                        </div>
                      </div>

                      {/* category */}
                      <div>
                        <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#0369a1', marginBottom: 6, letterSpacing: 0.5 }}>Category</label>
                        <div style={{ position: 'relative' }}>
                          <select name="category" value={form.category} onChange={onChange}
                            style={{ width: '100%', padding: '13px 40px 13px 16px', borderRadius: 13, fontSize: 14, background: 'rgba(255,255,255,0.7)', border: '1.5px solid rgba(14,165,233,0.15)', color: '#0c2a3a', outline: 'none', fontFamily: "'DM Sans',sans-serif", cursor: 'pointer' }}>
                            <option value="general">General Inquiry</option>
                            <option value="support">Technical Support</option>
                            <option value="therapy">Therapist Booking</option>
                            <option value="billing">Billing & Plans</option>
                            <option value="partnership">Partnership</option>
                          </select>
                          <span style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)', fontSize: 11, color: '#94a3b8', pointerEvents: 'none' }}>▼</span>
                        </div>
                      </div>

                      {/* subject */}
                      <Field label="Subject" name="subject" value={form.subject} onChange={onChange} placeholder="Brief subject line" />

                      {/* message */}
                      <div>
                        <Field label="Message" name="message" value={form.message} onChange={onChange} placeholder="Tell us more about how we can help you..." required rows={5} />
                        {errors.message && <p style={{ color: '#ef4444', fontSize: 11, marginTop: 4 }}>Please write your message</p>}
                      </div>

                      <button type="submit" className="btn-primary" disabled={loading}>
                        {loading ? (
                          <span style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: 'spin 0.8s linear infinite' }}>
                              <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
                              <path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" />
                            </svg>
                            Sending…
                          </span>
                        ) : (
                          <><Send size={16} /> Send Message</>
                        )}
                      </button>
                    </form>
                  </>
                )}
              </div>
            </TiltCard>
          </motion.div>

          {/* ── SIDEBAR (2 cols) ── */}
          <div className="lg:col-span-2 flex flex-col gap-6">

            {/* quick connect */}
            <motion.div {...fadeUp(0.12)}>
              <div className="glass-card p-6">
                <div className="eyebrow">Quick Connect</div>
                <h3 style={{ fontFamily: "'Fraunces',serif", fontSize: 20, fontWeight: 700, color: '#0c2a3a', marginBottom: 16 }}>Prefer Instant Help?</h3>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[
                    { icon: MessageCircle, label: 'Chat with AI', sub: 'Instant · Free', grad: 'from-sky-400 to-cyan-500', glow: 'rgba(14,165,233,0.3)', to: '/dashboard' },
                    { icon: Video, label: 'Book a Therapist', sub: 'Within 24 hrs', grad: 'from-emerald-400 to-teal-500', glow: 'rgba(16,185,129,0.3)', to: '/dashboard?tab=video' },
                  ].map((item, i) => (
                    <button key={i} onClick={() => navigate(item.to)}
                      style={{ display: 'flex', alignItems: 'center', gap: 12, padding: '12px 16px', borderRadius: 14, background: 'rgba(255,255,255,0.6)', border: '1px solid rgba(14,165,233,0.12)', cursor: 'pointer', transition: 'all 0.2s', textAlign: 'left', width: '100%' }}
                      onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.9)'}
                      onMouseLeave={e => e.currentTarget.style.background = 'rgba(255,255,255,0.6)'}>
                      <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${item.grad} flex items-center justify-center flex-shrink-0`}
                        style={{ boxShadow: `0 4px 12px ${item.glow}` }}>
                        <item.icon size={18} color="#fff" strokeWidth={2.2} />
                      </div>
                      <div>
                        <div style={{ fontSize: 14, fontWeight: 700, color: '#0c2a3a' }}>{item.label}</div>
                        <div style={{ fontSize: 11, color: '#94a3b8', marginTop: 1 }}>{item.sub}</div>
                      </div>
                      <ArrowRight size={15} style={{ color: '#94a3b8', marginLeft: 'auto' }} />
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* office hours */}
            <motion.div {...fadeUp(0.2)}>
              <div className="glass-card p-6">
                <div className="eyebrow">Office Hours</div>
                <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                  {[
                    { day: 'Monday – Friday', time: '9:00 AM – 8:00 PM IST', active: true },
                    { day: 'Saturday', time: '10:00 AM – 6:00 PM IST', active: true },
                    { day: 'Sunday', time: 'AI Support Only', active: false },
                  ].map((row, i) => (
                    <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '10px 14px', borderRadius: 12, background: row.active ? 'rgba(16,185,129,0.06)' : 'rgba(148,163,184,0.05)', border: `1px solid ${row.active ? 'rgba(16,185,129,0.15)' : 'rgba(148,163,184,0.1)'}` }}>
                      <span style={{ fontSize: 13, fontWeight: 600, color: '#334155' }}>{row.day}</span>
                      <span style={{ fontSize: 12, color: row.active ? '#059669' : '#94a3b8', fontWeight: 600 }}>{row.time}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 14, padding: '10px 14px', borderRadius: 12, background: 'rgba(16,185,129,0.07)', border: '1px solid rgba(16,185,129,0.15)' }}>
                  <span style={{ width: 8, height: 8, borderRadius: '50%', background: '#10b981', display: 'inline-block', animation: 'pulseDot 2s ease-in-out infinite', flexShrink: 0 }} />
                  <span style={{ fontSize: 12, fontWeight: 700, color: '#065f46' }}>AI Support is available 24/7 — always</span>
                </div>
              </div>
            </motion.div>

            {/* trust badges */}
            <motion.div {...fadeUp(0.28)}>
              <div className="glass-card p-6">
                <div className="eyebrow">Trusted & Secure</div>
                <div className="grid grid-cols-3 gap-3">
                  {[['🔒','HIPAA\nSafe'],['✅','Licensed\nDoctors'],['🛡️','End-to-End\nEncrypted'],['🏆','4.9★\nRating'],['🇮🇳','Made in\nIndia'],['💚','1M+\nLives']].map(([em, lbl], i) => (
                    <div key={i} style={{ textAlign: 'center', padding: '12px 8px', borderRadius: 12, background: 'rgba(255,255,255,0.6)', border: '1px solid rgba(14,165,233,0.1)' }}>
                      <div style={{ fontSize: 22, marginBottom: 4 }}>{em}</div>
                      <div style={{ fontSize: 10, fontWeight: 700, color: '#64748b', whiteSpace: 'pre-line', lineHeight: 1.3 }}>{lbl}</div>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ══════════ FAQ ══════════ */}
      <section className="relative z-10 max-w-3xl mx-auto px-6 pb-24">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }} className="text-center mb-10">
          <div className="eyebrow">FAQ</div>
          <h2 style={{ fontFamily: "'Fraunces',serif" }} className="text-4xl font-bold text-slate-900">
            Common <span className="grad-text">Questions</span>
          </h2>
        </motion.div>
        {faqs.map((f, i) => <FaqItem key={i} {...f} idx={i} />)}
      </section>

      {/* ══════════ CTA BAND ══════════ */}
      <section className="relative z-10 max-w-6xl mx-auto px-6 pb-28">
        <motion.div initial={{ opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
          <div className="rounded-3xl overflow-hidden relative"
            style={{ background: 'linear-gradient(135deg,#0369a1 0%,#0284c7 40%,#0891b2 70%,#059669 100%)' }}>
            <div className="absolute right-10 top-1/2 -translate-y-1/2 text-9xl font-black pointer-events-none select-none"
              style={{ color: 'rgba(255,255,255,0.05)', lineHeight: 1 }}>✚</div>
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8 px-10 py-10">
              <div>
                <div style={{ fontSize: 11, fontWeight: 700, letterSpacing: 3.5, textTransform: 'uppercase', color: 'rgba(186,230,253,0.9)', marginBottom: 8 }}>Start Today</div>
                <h3 style={{ fontFamily: "'Fraunces',serif" }} className="text-3xl font-bold text-white leading-tight mb-2">
                  Still Have Questions?
                </h3>
                <p style={{ color: 'rgba(186,230,253,0.85)', fontSize: 15, maxWidth: 400 }}>
                  Our AI is online right now and can answer most questions instantly — no waiting.
                </p>
              </div>
              <div className="flex gap-3 flex-wrap">
                <button onClick={() => navigate('/dashboard')}
                  className="px-8 py-4 rounded-xl font-bold text-base bg-white text-sky-700 shadow-lg hover:-translate-y-1 hover:shadow-xl transition-all duration-200 flex items-center gap-2">
                  Chat with AI <ArrowRight size={16} />
                </button>
                <button onClick={() => navigate('/register')}
                  className="px-8 py-4 rounded-xl font-semibold text-base text-white border border-white/30 bg-white/10 backdrop-blur-sm hover:bg-white/20 transition-all duration-200">
                  Get Started Free
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </section>
    </div>
  );
}