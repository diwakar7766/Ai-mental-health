import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { Mail, Lock, Loader2, AlertCircle, Check, Brain, Eye, EyeOff, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useAuthStore from '../store/authStore';

/* ── Three.js floating healthcare background ── */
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

      /* capsules */
      function capsule(r, h, mat) {
        const g = new THREE.Group();
        g.add(Object.assign(new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 20), mat)));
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
        cap._vy = (Math.random() - 0.5) * 0.003; cap._phase = Math.random() * Math.PI * 2;
        caps.push(cap); scene.add(cap);
      }

      /* crosses */
      function cross(s, mat) {
        const g = new THREE.Group();
        g.add(new THREE.Mesh(new THREE.BoxGeometry(s * 2.8, s, s * 0.16), mat));
        g.add(new THREE.Mesh(new THREE.BoxGeometry(s, s * 2.8, s * 0.16), mat));
        return g;
      }
      const crossMat = new THREE.MeshPhongMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.22, shininess: 100 });
      const crosses = [
        { m: cross(0.9, crossMat.clone()), x: 13, y: 7, z: -6 },
        { m: cross(0.6, crossMat.clone()), x: -15, y: -5, z: -10 },
        { m: cross(0.45, crossMat.clone()), x: 16, y: -9, z: -12 },
      ];
      crosses.forEach(c => { c.m.position.set(c.x, c.y, c.z); scene.add(c.m); });

      /* rings */
      const rings = [];
      [[- 16, 7, -14], [14, -6, -18], [0, 11, -20]].forEach((pos, i) => {
        const mat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.1, wireframe: true });
        const ring = new THREE.Mesh(new THREE.TorusGeometry(2 + i * 0.3, 0.07, 8, 48), mat);
        ring.position.set(...pos); ring._phase = i * (Math.PI / 2);
        rings.push(ring); scene.add(ring);
      });

      /* bubbles */
      const bubbles = [];
      for (let i = 0; i < 16; i++) {
        const mat = new THREE.MeshPhongMaterial({ color: [0xbae6fd, 0xa7f3d0, 0xe0f2fe][i % 3], transparent: true, opacity: 0.4, shininess: 180 });
        const b = new THREE.Mesh(new THREE.SphereGeometry(0.07 + Math.random() * 0.16, 10, 10), mat);
        b.position.set((Math.random() - 0.5) * 44, (Math.random() - 0.5) * 28, (Math.random() - 0.5) * 7 - 5);
        b._phase = Math.random() * Math.PI * 2; b._speed = 0.25 + Math.random() * 0.4; b._amp = 0.4 + Math.random() * 0.9;
        bubbles.push(b); scene.add(b);
      }

      const onResize = () => {
        if (!el) return;
        renderer.setSize(el.clientWidth, el.clientHeight);
        camera.aspect = el.clientWidth / el.clientHeight;
        camera.updateProjectionMatrix();
      };
      window.addEventListener('resize', onResize);

      const clock = new THREE.Clock();
      const animate = () => {
        animId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();
        caps.forEach(c => {
          c.position.y += c._vy;
          if (c.position.y > 14) c._vy = -Math.abs(c._vy);
          if (c.position.y < -14) c._vy = Math.abs(c._vy);
          c.rotation.x += c._rx; c.rotation.z += c._rz;
        });
        crosses.forEach((c, i) => { c.m.rotation.z = Math.sin(t * 0.4 + i) * 0.07; c.m.position.y += Math.sin(t * 0.35 + i) * 0.002; });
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

/* ── Input field component ── */
function InputField({ label, type, name, value, onChange, placeholder, icon: Icon, rightEl, required }) {
  const [focused, setFocused] = useState(false);
  return (
    <div>
      <label style={{ display: 'block', fontSize: 12, fontWeight: 700, color: '#0369a1', marginBottom: 7, letterSpacing: 0.4 }}>{label}</label>
      <div style={{ position: 'relative' }}>
        <Icon size={17} style={{ position: 'absolute', left: 14, top: '50%', transform: 'translateY(-50%)', color: focused ? '#0284c7' : '#94a3b8', transition: 'color 0.2s', flexShrink: 0 }} />
        <input
          type={type} name={name} value={value} onChange={onChange}
          placeholder={placeholder} required={required}
          onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
          style={{
            width: '100%', padding: '13px 44px 13px 42px', borderRadius: 13,
            fontSize: 14, fontFamily: "'DM Sans',sans-serif",
            background: focused ? 'rgba(255,255,255,0.95)' : 'rgba(255,255,255,0.75)',
            border: `1.5px solid ${focused ? 'rgba(2,132,199,0.45)' : 'rgba(14,165,233,0.18)'}`,
            color: '#0c2a3a', outline: 'none', transition: 'all 0.2s',
            boxShadow: focused ? '0 0 0 3px rgba(2,132,199,0.09)' : 'none',
          }}
        />
        {rightEl && <div style={{ position: 'absolute', right: 14, top: '50%', transform: 'translateY(-50%)' }}>{rightEl}</div>}
      </div>
    </div>
  );
}

/* ── Main Login ── */
const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [showPass, setShowPass] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuthStore();

  const handleChange = (e) => setFormData(f => ({ ...f, [e.target.name]: e.target.value }));

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true); setError(''); setSuccess('');
    if (!formData.email || !formData.password) { setError('Please fill in all fields'); setLoading(false); return; }
    try {
      const res = await axios.post('http://localhost:5000/api/auth/login', formData);
      if (res.data.success) {
        setSuccess('Login successful! Redirecting…');
        login(res.data.user, res.data.token);
        setTimeout(() => navigate('/dashboard'), 1500);
      }
    } catch (err) {
      setError(err.response?.data?.msg || 'Login failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ minHeight: '100vh', position: 'relative', overflow: 'hidden', display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20, fontFamily: "'DM Sans',sans-serif", background: 'linear-gradient(160deg,#f0f9ff 0%,#e0f2fe 35%,#f0fdf4 70%,#f8fafc 100%)' }}>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fraunces:wght@700&display=swap');
        *{box-sizing:border-box;}
        @keyframes pulseDot{0%,100%{opacity:1}50%{opacity:0.3}}
        @keyframes orbA{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(-26px) scale(1.07)}}
        @keyframes orbB{0%,100%{transform:translateY(0) scale(1)}50%{transform:translateY(20px) scale(0.94)}}
        @keyframes spin{to{transform:rotate(360deg)}}
        @keyframes checkPop{0%{transform:scale(0)}80%{transform:scale(1.18)}100%{transform:scale(1)}}
        @keyframes slideDown{from{opacity:0;transform:translateY(-10px)}to{opacity:1;transform:translateY(0)}}
        .login-btn{width:100%;padding:14px;border-radius:13px;background:linear-gradient(135deg,#0284c7,#0ea5e9 60%,#38bdf8);color:#fff;font-weight:700;font-size:16px;border:none;cursor:pointer;box-shadow:0 4px 20px rgba(2,132,199,0.4);transition:all 0.25s;font-family:'DM Sans',sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;}
        .login-btn:hover:not(:disabled){transform:translateY(-2px) scale(1.01);box-shadow:0 8px 30px rgba(2,132,199,0.52);}
        .login-btn:disabled{opacity:0.7;cursor:not-allowed;}
        .social-btn{display:flex;align-items:center;justify-content:center;gap:10px;padding:11px;border-radius:12px;border:1.5px solid rgba(14,165,233,0.18);background:rgba(255,255,255,0.8);font-size:14px;font-weight:600;color:#334155;cursor:pointer;transition:all 0.2s;flex:1;font-family:'DM Sans',sans-serif;backdrop-filter:blur(10px);}
        .social-btn:hover{background:rgba(255,255,255,0.95);border-color:rgba(2,132,199,0.32);transform:translateY(-2px);box-shadow:0 4px 14px rgba(2,132,199,0.12);}
      `}</style>

      {/* 3-D canvas */}
      <ThreeBg />

      {/* soft grid overlay */}
      <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(rgba(14,165,233,0.03) 1px,transparent 1px),linear-gradient(90deg,rgba(14,165,233,0.03) 1px,transparent 1px)', backgroundSize: '52px 52px', pointerEvents: 'none', zIndex: 0 }} />

      {/* ── Card ── */}
      <motion.div
        initial={{ opacity: 0, y: 36, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        style={{ position: 'relative', zIndex: 10, width: '100%', maxWidth: 460 }}
      >
        <div style={{ background: 'rgba(255,255,255,0.82)', border: '1px solid rgba(14,165,233,0.16)', borderRadius: 28, backdropFilter: 'blur(24px)', boxShadow: '0 24px 64px rgba(14,165,233,0.14), 0 4px 16px rgba(0,0,0,0.04), inset 0 1px 0 rgba(255,255,255,0.95)', padding: '44px 40px', overflow: 'hidden', position: 'relative' }}>

          {/* top glow accent */}
          <div style={{ position: 'absolute', top: -60, right: -60, width: 200, height: 200, borderRadius: '50%', background: 'radial-gradient(circle,rgba(14,165,233,0.18),transparent 70%)', filter: 'blur(40px)', pointerEvents: 'none' }} />
          <div style={{ position: 'absolute', bottom: -40, left: -40, width: 160, height: 160, borderRadius: '50%', background: 'radial-gradient(circle,rgba(16,185,129,0.14),transparent 70%)', filter: 'blur(36px)', pointerEvents: 'none' }} />

          {/* ── Header ── */}
          <div style={{ textAlign: 'center', marginBottom: 32 }}>
            {/* logo */}
            <Link to="/" style={{ textDecoration: 'none', display: 'inline-flex', alignItems: 'center', gap: 10, marginBottom: 20 }}>
              <div style={{ width: 46, height: 46, borderRadius: 14, background: 'linear-gradient(135deg,#0284c7,#0ea5e9 60%,#10b981)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 6px 20px rgba(2,132,199,0.38)' }}>
                <Brain size={24} color="#fff" strokeWidth={2.2} />
              </div>
              <span style={{ fontFamily: "'Fraunces',serif", fontSize: 22, fontWeight: 700, background: 'linear-gradient(135deg,#0284c7,#0ea5e9,#10b981)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>MindfulAI</span>
            </Link>

            {/* status chip */}
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 7, background: 'rgba(2,132,199,0.08)', border: '1px solid rgba(2,132,199,0.2)', padding: '6px 16px', borderRadius: 100, fontSize: 12, fontWeight: 600, color: '#0369a1', marginBottom: 16 }}>
              <span style={{ width: 6, height: 6, borderRadius: '50%', background: '#10b981', display: 'inline-block', animation: 'pulseDot 2s ease-in-out infinite' }} />
              Secure · Encrypted · HIPAA Safe
            </div>

            <h2 style={{ fontFamily: "'Fraunces',serif", fontSize: 30, fontWeight: 700, color: '#0c2a3a', marginBottom: 6 }}>Welcome Back 💙</h2>
            <p style={{ fontSize: 14, color: '#64748b' }}>Sign in to continue your wellness journey</p>
          </div>

          {/* ── Alerts ── */}
          <AnimatePresence>
            {error && (
              <motion.div key="err" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}
                style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '12px 16px', borderRadius: 12, background: 'rgba(239,68,68,0.07)', border: '1px solid rgba(239,68,68,0.2)', marginBottom: 20, fontSize: 13, color: '#dc2626', fontWeight: 500 }}>
                <AlertCircle size={15} style={{ flexShrink: 0 }} />
                {error}
              </motion.div>
            )}
            {success && (
              <motion.div key="ok" initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }}
                style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '12px 16px', borderRadius: 12, background: 'rgba(16,185,129,0.07)', border: '1px solid rgba(16,185,129,0.2)', marginBottom: 20, fontSize: 13, color: '#059669', fontWeight: 500 }}>
                <Check size={15} style={{ flexShrink: 0 }} />
                {success}
              </motion.div>
            )}
          </AnimatePresence>

          {/* ── Form ── */}
          <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>

            <InputField label="Email Address" type="email" name="email" value={formData.email}
              onChange={handleChange} placeholder="you@example.com" icon={Mail} required />

            <InputField label="Password" type={showPass ? 'text' : 'password'} name="password"
              value={formData.password} onChange={handleChange} placeholder="••••••••" icon={Lock} required
              rightEl={
                <button type="button" onClick={() => setShowPass(v => !v)}
                  style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#94a3b8', padding: 0, display: 'flex' }}>
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              } />

            {/* forgot password */}
            <div style={{ textAlign: 'right', marginTop: -8 }}>
              <Link to="/forgot-password" style={{ fontSize: 12, fontWeight: 600, color: '#0369a1', textDecoration: 'none', transition: 'color 0.2s' }}
                onMouseEnter={e => e.target.style.color = '#0284c7'} onMouseLeave={e => e.target.style.color = '#0369a1'}>
                Forgot password?
              </Link>
            </div>

            <button type="submit" className="login-btn" disabled={loading}>
              {loading
                ? <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" style={{ animation: 'spin 0.8s linear infinite' }}><path d="M12 2v4M12 18v4M4.93 4.93l2.83 2.83M16.24 16.24l2.83 2.83M2 12h4M18 12h4M4.93 19.07l2.83-2.83M16.24 7.76l2.83-2.83" /></svg>
                : <><span>Sign In</span> <ArrowRight size={16} /></>
              }
            </button>
          </form>

          {/* ── Divider ── */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, margin: '22px 0' }}>
            <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg,transparent,rgba(14,165,233,0.2))' }} />
            <span style={{ fontSize: 12, fontWeight: 600, color: '#94a3b8' }}>or continue with</span>
            <div style={{ flex: 1, height: 1, background: 'linear-gradient(90deg,rgba(14,165,233,0.2),transparent)' }} />
          </div>

          {/* ── Social buttons ── */}
          <div style={{ display: 'flex', gap: 10, marginBottom: 24 }}>
            <button className="social-btn">
              <svg width="18" height="18" viewBox="0 0 24 24"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" fill="#34A853"/><path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" fill="#EA4335"/></svg>
              Google
            </button>
            <button className="social-btn">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="#1877F2"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
              Facebook
            </button>
          </div>

          {/* ── Trust strip ── */}
          <div style={{ display: 'flex', justifyContent: 'center', gap: 16, marginBottom: 24 }}>
            {[['🔒','HIPAA Safe'],['✅','Licensed'],['🛡️','Encrypted']].map(([em,lbl]) => (
              <div key={lbl} style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, fontWeight: 600, color: '#64748b' }}>
                <span style={{ fontSize: 13 }}>{em}</span>{lbl}
              </div>
            ))}
          </div>

          {/* ── Register link ── */}
          <p style={{ textAlign: 'center', fontSize: 14, color: '#64748b' }}>
            Don't have an account?{' '}
            <Link to="/register" style={{ color: '#0284c7', fontWeight: 700, textDecoration: 'none' }}
              onMouseEnter={e => e.target.style.textDecoration = 'underline'} onMouseLeave={e => e.target.style.textDecoration = 'none'}>
              Create account →
            </Link>
          </p>
        </div>
      </motion.div>
    </div>
  );
};

export default Login;