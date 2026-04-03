import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { User, Mail, Lock, AlertCircle, Check, Brain, Eye, EyeOff, ArrowRight, Shield } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useAuthStore from '../store/authStore';

/* ── Three.js background (same as Login) ── */
function ThreeBg() {
  const mountRef = useRef(null);
  useEffect(() => {
    let animId, renderer;
    const el = mountRef.current;
    const script = document.createElement('script');
    script.src = 'https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';
    script.onload = () => {
      const THREE = window.THREE;
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(el.clientWidth, el.clientHeight);
      renderer.setClearColor(0x000000, 0);
      el.appendChild(renderer.domElement);
      const scene = new THREE.Scene();
      const camera = new THREE.PerspectiveCamera(55, el.clientWidth / el.clientHeight, 0.1, 200);
      camera.position.z = 28;
      scene.add(new THREE.AmbientLight(0xffffff, 0.6));
      const d1 = new THREE.DirectionalLight(0xbae6fd, 1.4); d1.position.set(10, 20, 10); scene.add(d1);
      const d2 = new THREE.DirectionalLight(0xa7f3d0, 0.8); d2.position.set(-10, -8, 5); scene.add(d2);

      function capsule(r, h, mat) {
        const g = new THREE.Group();
        g.add(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 20), mat));
        const top = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), mat.clone());
        top.position.y = h / 2; g.add(top);
        const bot = new THREE.Mesh(new THREE.SphereGeometry(r, 20, 10, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), mat.clone());
        bot.position.y = -h / 2; g.add(bot);
        return g;
      }
      const caps = [];
      const colors = [0xe0f2fe, 0xdcfce7, 0xbae6fd, 0xa7f3d0, 0xfef9c3];
      for (let i = 0; i < 10; i++) {
        const mat = new THREE.MeshPhongMaterial({ color: colors[i % 5], transparent: true, opacity: 0.5, shininess: 160 });
        const cap = capsule(0.28 + Math.random() * 0.14, 0.9 + Math.random() * 0.5, mat);
        cap.position.set((Math.random() - 0.5) * 40, (Math.random() - 0.5) * 26, (Math.random() - 0.5) * 8 - 6);
        cap.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, Math.random() * Math.PI * 2);
        cap._rx = (Math.random() - 0.5) * 0.008; cap._rz = (Math.random() - 0.5) * 0.006;
        cap._vy = (Math.random() - 0.5) * 0.003;
        caps.push(cap); scene.add(cap);
      }
      function cross(s, mat) {
        const g = new THREE.Group();
        g.add(new THREE.Mesh(new THREE.BoxGeometry(s * 2.8, s, s * 0.16), mat));
        g.add(new THREE.Mesh(new THREE.BoxGeometry(s, s * 2.8, s * 0.16), mat));
        return g;
      }
      const crossMat = new THREE.MeshPhongMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.22, shininess: 100 });
      [{ x: 13, y: 7, z: -6, s: 0.9 }, { x: -15, y: -5, z: -10, s: 0.6 }, { x: 16, y: -9, z: -12, s: 0.45 }].forEach((c, i) => {
        const m = cross(c.s, crossMat.clone()); m.position.set(c.x, c.y, c.z);
        m._i = i; scene.add(m); caps.push({ _cross: m, _rx: 0, _rz: 0, _vy: 0 });
      });
      const rings = [];
      [[-16, 7, -14], [14, -6, -18], [0, 11, -20]].forEach((pos, i) => {
        const mat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.1, wireframe: true });
        const ring = new THREE.Mesh(new THREE.TorusGeometry(2 + i * 0.3, 0.07, 8, 48), mat);
        ring.position.set(...pos); ring._phase = i * (Math.PI / 2);
        rings.push(ring); scene.add(ring);
      });
      const bubbles = [];
      for (let i = 0; i < 16; i++) {
        const mat = new THREE.MeshPhongMaterial({ color: [0xbae6fd, 0xa7f3d0, 0xe0f2fe][i % 3], transparent: true, opacity: 0.4, shininess: 180 });
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.07 + Math.random() * 0.16, 10, 10), mat);
        b.position.set((Math.random() - 0.5) * 44, (Math.random() - 0.5) * 28, (Math.random() - 0.5) * 7 - 5);
        b._phase = Math.random() * Math.PI * 2; b._speed = 0.25 + Math.random() * 0.4; b._amp = 0.4 + Math.random() * 0.9;
        bubbles.push(b); scene.add(b);
      }
      const onResize = () => { if (!el) return; renderer.setSize(el.clientWidth, el.clientHeight); camera.aspect = el.clientWidth / el.clientHeight; camera.updateProjectionMatrix(); };
      window.addEventListener('resize', onResize);
      const clock = new THREE.Clock();
      const animate = () => {
        animId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        caps.forEach(c => {
          if (c._cross) { c._cross.rotation.z = Math.sin(t * 0.4 + c._i) * 0.07; c._cross.position.y += Math.sin(t * 0.35 + c._i) * 0.002; return; }
          c.position.y += c._vy;
          if (c.position.y > 14) c._vy = -Math.abs(c._vy);
          if (c.position.y < -14) c._vy = Math.abs(c._vy);
          c.rotation.x += c._rx; c.rotation.z += c._rz;
        });
        rings.forEach(ring => {
          const p = 1 + 0.05 * Math.sin(t * 1.1 + ring._phase);
          ring.scale.set(p, p, 1); ring.material.opacity = 0.07 + 0.05 * Math.abs(Math.sin(t * 0.7 + ring._phase));
          ring.rotation.x = t * 0.04; ring.rotation.y = t * 0.03;
        });
        bubbles.forEach(b => { b.position.y += Math.sin(t * b._speed + b._phase) * b._amp * 0.003; });
        renderer.render(scene, camera);
      };
      animate();
      return () => { window.removeEventListener('resize', onResize); cancelAnimationFrame(animId); renderer.dispose(); };
    };
    document.head.appendChild(script);
    return () => { cancelAnimationFrame(animId); if (renderer && el && el.contains(renderer.domElement)) { el.removeChild(renderer.domElement); renderer.dispose(); } };
  }, []);
  return <div ref={mountRef} style={{ position: 'absolute', inset: 0, zIndex: 0, pointerEvents: 'none' }} />;
}

/* ── Password strength ── */
function getStrength(pwd) {
  if (!pwd) return { score: 0, label: '', color: '' };
  let s = 0;
  if (pwd.length >= 8) s++;
  if (/[A-Z]/.test(pwd)) s++;
  if (/[a-z]/.test(pwd)) s++;
  if (/\d/.test(pwd)) s++;
  if (/[@$!%*?&]/.test(pwd)) s++;
  if (s <= 1) return { score: s, label: 'Weak', color: '#ef4444' };
  if (s <= 2) return { score: s, label: 'Fair', color: '#f97316' };
  if (s <= 3) return { score: s, label: 'Good', color: '#eab308' };
  if (s <= 4) return { score: s, label: 'Strong', color: '#10b981' };
  return { score: s, label: 'Excellent', color: '#0284c7' };
}

const rules = [
  { label: 'At least 8 characters', test: p => p.length >= 8 },
  { label: 'One uppercase letter', test: p => /[A-Z]/.test(p) },
  { label: 'One lowercase letter', test: p => /[a-z]/.test(p) },
  { label: 'One number', test: p => /\d/.test(p) },
  { label: 'One special char (@$!%*?&)', test: p => /[@$!%*?&]/.test(p) },
];

/* ── Input field ── */
function InputField({ label, type, name, value, onChange, placeholder, icon: Icon, rightEl, hint }) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#0369a1', marginBottom: 7, letterSpacing: 0.4 }}>{label}</label>
      <div style={{ position: 'relative' }}>
        <Icon size={17} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: focused ? '#0284c7' : '#94a3b8', transition: 'color 0.2s', pointerEvents: 'none' }} />
        <input type={type} name={name} value={value} onChange={onChange} placeholder={placeholder} required
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          style={{ width: '100%', padding: '13px 44px 13px 42px', borderRadius: 13, fontSize: 14, fontFamily: "'DM Sans',sans-serif", background: focused ? 'rgba(255,255,255,0.96)' : 'rgba(255,255,255,0.76)', border: `1.5px solid ${focused ? 'rgba(2,132,199,0.45)' : 'rgba(14,165,233,0.18)'}`, color: '#0c2a3a', outline: 'none', transition: 'all 0.2s', boxShadow: focused ? '0 0 0 3px rgba(2,132,199,0.09)' : 'none' }} />
        {rightEl && <div style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)' }}>{rightEl}</div>}
      </div>
      {hint && <p style={{ fontSize: 11, color: '#94a3b8', marginTop: 5, lineHeight: 1.5 }}>{hint}</p>}
    </div>
  );
}

/* ── Main Register ── */
const Register = () => {
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [step, setStep] = useState(1); // 1 = form, 2 = success
  const [agreed, setAgreed] = useState(false);
  const navigate = useNavigate();
  const { register } = useAuthStore();

  const strength = getStrength(formData.password);
  const passwordsMatch = formData.password && formData.confirmPassword && formData.password === formData.confirmPassword;

  const handleChange = (e) => setFormData(f => ({ ...f, [e.target.name]: e.target.value }));

  const validate = () => {
    if (!formData.name || !formData.email || !formData.password || !formData.confirmPassword) { setError('Please fill in all fields'); return false; }
    if (formData.password !== formData.confirmPassword) { setError('Passwords do not match'); return false; }
    if (formData.password.length < 8) { setError('Password must be at least 8 characters'); return false; }
    if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])/.test(formData.password)) { setError('Password must contain uppercase, lowercase, number, and special character'); return false; }
    if (!agreed) { setError('Please agree to the Terms of Service and Privacy Policy'); return false; }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(''); setSuccess('');
    if (!validate()) return;
    setLoading(true);
    try {
      const res = await axios.post('http://localhost:5000/api/auth/register', formData);
      if (res.data.success) {
        setSuccess('Registration successful! Redirecting to dashboard...');
        setStep(2);
        register(res.data.user, res.data.token);
        setTimeout(() => navigate('/dashboard'), 2200);
      }
    } catch (err) {
      setError(err.response?.data?.msg || err.response?.data?.errors?.[0]?.msg || 'Registration failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '24px 20px', fontFamily: "'DM Sans',sans-serif", background: 'linear-gradient(160deg,#f0f9ff 0%,#e0f2fe 35%,#f0fdf4 70%,#f8fafc 100%)' }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fraunces:wght@700&display=swap');
        *{box-sizing:border-box;}
        @keyframes pulseDot{0%,100%{opacity:1}50%{opacity:0.3}}
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes checkPop{0%{transform:scale(0) rotate(-15deg)}70%{transform:scale(1.2) rotate(4deg)}100%{transform:scale(1) rotate(0deg)}}
        @keyframes confetti{0%{opacity:1;transform:translateY(0) rotate(0deg)}100%{opacity:0;transform:translateY(-60px) rotate(360deg)}}
        .reg-btn{width:100%;padding:14px;border-radius:13px;background:linear-gradient(135deg,#0284c7,#0ea5e9 60%,#38bdf8);color:#fff;font-weight:700;font-size:16px;border:none;cursor:pointer;box-shadow:0 4px 20px rgba(2,132,199,0.4);transition:all 0.25s;font-family:'DM Sans',sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;}
        .reg-btn:hover:not(:disabled){transform:translateY(-2px) scale(1.01);box-shadow:0 8px 30px rgba(2,132,199,0.52);}
        .reg-btn:disabled{opacity:0.65;cursor:not-allowed;}
        .social-btn{display:flex;align-items:center;justify-content:center;gap:10px;padding:11px;border-radius:12px;border:1.5px solid rgba(14,165,233,0.18);background:rgba(255,255,255,0.8);font-size:14px;font-weight:600;color:#334155;cursor:pointer;transition:all 0.2s;flex:1;font-family:'DM Sans',sans-serif;backdrop-filter:blur(10px);}
        .social-btn:hover{background:rgba(255,255,255,0.95);border-color:rgba(2,132,199,0.32);transform:translateY(-2px);box-shadow:0 4px 14px rgba(2,132,199,0.12);}
        .rule-item{display:flex;align-items:center;gap:7px;font-size:11px;font-weight:500;transition:color 0.2s;}
        .checkbox-custom{width:18px;height:18px;border-radius:6px;border:1.5px solid rgba(14,165,233,0.3);background:rgba(255,255,255,0.8);cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.2s;flex-shrink:0;}
        .checkbox-custom.checked{background:linear-gradient(135deg,#0284c7,#10b981);border-color:transparent;box-shadow:0 2px 8px rgba(2,132,199,0.3);}
      `}</style>

      <ThreeBg />
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(14,165,233,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(14,165,233,0.03) 1px,transparent 1px)', backgroundSize: '52px 52px', pointerEvents: 'none', zIndex: 0 }} />

      <motion.div initial={{ opacity: 0, y: 36, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: 480 }}>

        <div style={{ background: 'rgba(255,255,255,0.82)', border: '1px solid rgba(14,165,233,0.16)', borderRadius: 28, backdropFilter: 'blur(24px)', boxShadow: '0 24px 64px rgba(14,165,233,0.14),0 4px 16px rgba(0,0,0,0.04),inset 0 1px 0 rgba(255,255,255,0.95)', padding: '40px 38px', overflow: 'hidden', position: 'relative' }}>

          {/* glow blobs */}
          <div style={{ position: 'absolute', top: -60, right: -60, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle,rgba(16,185,129,0.16),transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: -40, left: -40, width: 160, height: 160, borderRadius: '50%', background: 'radial-gradient(circle,rgba(14,165,233,0.12),transparent 70%)', filter: 'blur(36px)', pointerEvents: 'none' }} />

          <AnimatePresence mode="wait">

            {/* ══ SUCCESS STATE ══ */}
            {step === 2 ? (
              <motion.div key="success" initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }} transition={{ duration: 0.5 }}
                style={{ textAlign: 'center', padding: '20px 0' }}>
                {/* confetti dots */}
                {['#0284c7','#10b981','#38bdf8','#6ee7b7','#bae6fd'].map((c, i) => (
                  <div key={i} style={{ position: 'absolute', top: 40 + i * 12, left: 60 + i * 40, width: 8, height: 8, borderRadius: '50%', background: c, animation: `confetti 1.2s ${i * 0.15}s ease-out forwards` }} />
                ))}
                <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg,#0284c7,#10b981)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', boxShadow: '0 10px 32px rgba(2,132,199,0.4)', animation: 'checkPop 0.6s ease' }}>
                  <Check size={38} color="#fff" strokeWidth={2.8} />
                </div>
                <h3 style={{ fontFamily: "'Fraunces',serif", fontSize: 28, fontWeight: 700, color: '#0c2a3a', marginBottom: 10 }}>Welcome to MindfulAI! 🎉</h3>
                <p style={{ color: '#64748b', fontSize: 15, lineHeight: 1.7, marginBottom: 8 }}>Your account has been created successfully.</p>
                <p style={{ color: '#94a3b8', fontSize: 13 }}>Redirecting you to your dashboard…</p>
                <div style={{ marginTop: 24, height: 4, borderRadius: 4, background: 'rgba(14,165,233,0.1)', overflow: 'hidden' }}>
                  <motion.div initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: 2, ease: 'linear' }}
                    style={{ height: '100%', background: 'linear-gradient(90deg,#0284c7,#10b981)', borderRadius: 4 }} />
                </div>
              </motion.div>
            ) : (

              /* ══ FORM STATE ══ */
              <motion.div key="form" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>

                {/* Header */}
                <div style={{ textAlign: 'center', marginBottom: 28 }}>
                  <Link to="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
                    <div style={{ width: 44, height: 44, borderRadius: 13, background: 'linear-gradient(135deg,#0284c7,#0ea5e9 60%,#10b981)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 20px rgba(2,132,199,0.38)' }}>
                      <Brain size={22} color="#fff" strokeWidth={2.2} />
                    </div>
                    <span style={{ fontFamily: "'Fraunces',serif", fontSize: 21, fontWeight: 700, background: 'linear-gradient(135deg,#0284c7,#0ea5e9,#10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>MindfulAI</span>
                  </Link>
                  <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.22)', padding: '6px 16px', borderRadius: 100, fontSize: 12, fontWeight: 600, color: '#059669', marginBottom: 14 }}>
                    <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981', display: 'inline-block', animation: 'pulseDot 2s ease-in-out infinite' }} />
                    Free Forever · No Credit Card Needed
                  </div>
                  <h2 style={{ fontFamily: "'Fraunces',serif", fontSize: 28, fontWeight: 700, color: '#0c2a3a', marginBottom: 5 }}>Create Your Account 🌿</h2>
                  <p style={{ fontSize: 14, color: '#64748b' }}>Join our supportive mental wellness community</p>
                </div>

                {/* Alerts */}
                <AnimatePresence>
                  {error && (
                    <motion.div key="err" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                      style={{ display: 'flex', alignItems: 'flex-start', gap: 9, padding: '12px 16px', borderRadius: 12, background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.2)', marginBottom: 18, fontSize: 13, color: '#dc2626', fontWeight: 500 }}>
                      <AlertCircle size={15} style={{ flexShrink: 0, marginTop: 1 }} />{error}
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Form */}
                <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>

                  {/* Name + Email row */}
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 14 }}>
                    <InputField label="Full Name" type="text" name="name" value={formData.name} onChange={handleChange} placeholder="John Doe" icon={User} />
                    <InputField label="Email Address" type="email" name="email" value={formData.email} onChange={handleChange} placeholder="you@email.com" icon={Mail} />
                  </div>

                  {/* Password */}
                  <div>
                    <InputField label="Password" type={showPass ? 'text' : 'password'} name="password" value={formData.password}
                      onChange={handleChange} placeholder="••••••••" icon={Lock}
                      rightEl={
                        <button type="button" onClick={() => setShowPass(v => !v)}
                          style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: 0, display: 'flex' }}>
                          {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                        </button>
                      } />

                    {/* strength bar */}
                    {formData.password && (
                      <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} style={{ marginTop: 10 }}>
                        <div style={{ display: 'flex', gap: 4, marginBottom: 6 }}>
                          {[1, 2, 3, 4, 5].map(i => (
                            <div key={i} style={{ flex: 1, height: 3, borderRadius: 3, background: i <= strength.score ? strength.color : 'rgba(14,165,233,0.1)', transition: 'background 0.3s' }} />
                          ))}
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '4px 14px' }}>
                            {rules.map((r, i) => (
                              <div key={i} className="rule-item" style={{ color: r.test(formData.password) ? '#10b981' : '#94a3b8' }}>
                                {r.test(formData.password) ? <Check size={11} /> : <div style={{ width: 11, height: 11, borderRadius: '50%', border: '1.5px solid currentColor' }} />}
                                {r.label}
                              </div>
                            ))}
                          </div>
                          <span style={{ fontSize: 11, fontWeight: 700, color: strength.color, flexShrink: 0, marginLeft: 8 }}>{strength.label}</span>
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Confirm Password */}
                  <div>
                    <InputField label="Confirm Password" type={showConfirm ? 'text' : 'password'} name="confirmPassword"
                      value={formData.confirmPassword} onChange={handleChange} placeholder="••••••••" icon={Lock}
                      rightEl={
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          {formData.confirmPassword && (
                            <span style={{ fontSize: 14 }}>{passwordsMatch ? '✅' : '❌'}</span>
                          )}
                          <button type="button" onClick={() => setShowConfirm(v => !v)}
                            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: 0, display: 'flex' }}>
                            {showConfirm ? <EyeOff size={16} /> : <Eye size={16} />}
                          </button>
                        </div>
                      } />
                    {formData.confirmPassword && !passwordsMatch && (
                      <p style={{ fontSize: 11, color: '#ef4444', marginTop: 5 }}>Passwords do not match</p>
                    )}
                  </div>

                  {/* Terms checkbox */}
                  <div style={{ display: 'flex', alignItems: 'flex-start', gap: 10 }}>
                    <div className={`checkbox-custom${agreed ? ' checked' : ''}`} onClick={() => setAgreed(v => !v)} style={{ marginTop: 1 }}>
                      {agreed && <Check size={11} color="#fff" strokeWidth={3} />}
                    </div>
                    <p style={{ fontSize: 12, color: '#64748b', lineHeight: 1.6, cursor: 'pointer' }} onClick={() => setAgreed(v => !v)}>
                      I agree to the{' '}
                      <Link to="#" style={{ color: '#0284c7', fontWeight: 600, textDecoration: 'none' }} onClick={e => e.stopPropagation()}>Terms of Service</Link>
                      {' '}and{' '}
                      <Link to="#" style={{ color: '#0284c7', fontWeight: 600, textDecoration: 'none' }} onClick={e => e.stopPropagation()}>Privacy Policy</Link>
                    </p>
                  </div>

                  {/* Submit */}
                  <button type="submit" className="reg-btn" disabled={loading || !agreed}>
                    {loading
                      ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: 'spin 0.8s linear infinite' }}><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" /></svg>
                      : <><span>Create Account</span><ArrowRight size={16} /></>
                    }
                  </button>
                </form>

                {/* Divider */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '20px 0' }}>
                  <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg,transparent,rgba(14,165,233,0.2))' }} />
                  <span style={{ fontSize: 12, fontWeight: 600, color: '#94a3b8' }}>or sign up with</span>
                  <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg,rgba(14,165,233,0.2),transparent)' }} />
                </div>

                {/* Social */}
                <div style={{ display: 'flex', gap: 10, marginBottom: 20 }}>
                  <button className="social-btn">
                    <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
                    Google
                  </button>
                  <button className="social-btn">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
                    Facebook
                  </button>
                </div>

                {/* Trust strip */}
                <div style={{ display: 'flex', justifyContent: 'center', gap: 18, marginBottom: 20 }}>
                  {[['🔒','HIPAA Safe'],['✅','Licensed'],['🛡️','Encrypted']].map(([em, lbl]) => (
                    <div key={lbl} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, fontWeight: 600, color: '#64748b' }}>
                      <span style={{ fontSize: 13 }}>{em}</span>{lbl}
                    </div>
                  ))}
                </div>

                {/* Login link */}
                <p style={{ textAlign: 'center', fontSize: 14, color: '#64748b' }}>
                  Already have an account?{' '}
                  <Link to="/login" style={{ color: '#0284c7', fontWeight: 700, textDecoration: 'none' }}
                    onMouseEnter={e => e.target.style.textDecoration = 'underline'} onMouseLeave={e => e.target.style.textDecoration = 'none'}>
                    Sign in →
                  </Link>
                </p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.div>
    </div>
  );
};

export default Register;