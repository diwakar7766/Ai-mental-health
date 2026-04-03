import { useState, useEffect, useRef } from "react";

const testimonials = [
  { text: "MindfulAI changed my life. The AI chat is so supportive and the therapists are amazing!", name: "Sarah J.", role: "Student" },
  { text: "The mood tracking and insights helped me understand myself better.", name: "Mike C.", role: "Designer" },
  { text: "Best mental health platform. Secure, private, and easy to use.", name: "Emma W.", role: "Engineer" },
];

const features = [
  { emoji: "💬", color: "#0ea5e9", glow: "rgba(14,165,233,0.35)", title: "AI Chat", desc: "24/7 instant AI support, available anytime you need someone to talk to." },
  { emoji: "📊", color: "#10b981", glow: "rgba(16,185,129,0.35)", title: "Mood Tracking", desc: "Monitor emotional patterns & identify triggers with advanced analytics." },
  { emoji: "🎥", color: "#06b6d4", glow: "rgba(6,182,212,0.35)", title: "Video Therapy", desc: "Connect with licensed therapists for professional counseling sessions." },
  { emoji: "🎙️", color: "#3b82f6", glow: "rgba(59,130,246,0.35)", title: "Voice Calls", desc: "Talk directly with mental health professionals via secure voice." },
];

const why = [
  { emoji: "🔒", title: "Bank-Grade Security", description: "End-to-end encryption ensures your mental health data stays completely private and secure." },
  { emoji: "👩‍⚕️", title: "Licensed Professionals", description: "Connect with verified therapists and counselors who are fully licensed and experienced." },
  { emoji: "📈", title: "Data-Driven Insights", description: "Get actionable mental health insights backed by scientific research and AI analysis." },
];

/* ── 3D tilt hook ── */
function use3DTilt(strength = 10) {
  const ref = useRef(null);
  const [ts, setTs] = useState({});
  const move = (e) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const rx = -(((e.clientY - r.top) / r.height) - 0.5) * strength * 2;
    const ry = (((e.clientX - r.left) / r.width) - 0.5) * strength * 2;
    setTs({ transform: `perspective(900px) rotateX(${rx}deg) rotateY(${ry}deg) scale3d(1.03,1.03,1.03)`, transition: "transform 0.1s ease" });
  };
  const leave = () => setTs({ transform: "perspective(900px) rotateX(0deg) rotateY(0deg) scale3d(1,1,1)", transition: "transform 0.6s ease" });
  return { ref, ts, move, leave };
}
function TiltCard({ children, className, strength, style: extStyle }) {
  const { ref, ts, move, leave } = use3DTilt(strength || 10);
  return (
    <div ref={ref} style={{ ...ts, transformStyle: "preserve-3d", ...extStyle }}
      onMouseMove={move} onMouseLeave={leave} className={className}>
      {children}
    </div>
  );
}

/* ══════════════════════════════════════════
   SIMPLE HEALTHCARE 3D BACKGROUND
   — slow-rotating pill capsules
   — gentle floating plus/cross signs
   — calm heartbeat pulse rings
   — soft ambient spheres
══════════════════════════════════════════ */
function HealthBg() {
  const mountRef = useRef(null);

  useEffect(() => {
    let animId, renderer, scene, camera;
    const container = mountRef.current;
    if (!container) return;

    const script = document.createElement("script");
    script.src = "https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js";
    script.onload = () => {
      const THREE = window.THREE;
      const W = window.innerWidth, H = window.innerHeight;

      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
      renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
      renderer.setSize(W, H);
      renderer.setClearColor(0x000000, 0);
      container.appendChild(renderer.domElement);

      scene = new THREE.Scene();
      camera = new THREE.PerspectiveCamera(50, W / H, 0.1, 200);
      camera.position.z = 30;

      /* Lights */
      scene.add(new THREE.AmbientLight(0xffffff, 0.5));
      const sun = new THREE.DirectionalLight(0xbae6fd, 1.5);
      sun.position.set(10, 20, 15);
      scene.add(sun);
      const fill = new THREE.DirectionalLight(0xa7f3d0, 0.8);
      fill.position.set(-15, -10, 5);
      scene.add(fill);

      /* ── Helper: capsule shape (cylinder + 2 half-spheres) ── */
      function makeCapsule(radius, height, matTop, matBody) {
        const g = new THREE.Group();
        const body = new THREE.Mesh(new THREE.CylinderGeometry(radius, radius, height, 24), matBody);
        const top  = new THREE.Mesh(new THREE.SphereGeometry(radius, 24, 12, 0, Math.PI*2, 0, Math.PI/2), matTop);
        const bot  = new THREE.Mesh(new THREE.SphereGeometry(radius, 24, 12, 0, Math.PI*2, Math.PI/2, Math.PI/2), matBody);
        top.position.y =  height / 2;
        bot.position.y = -height / 2;
        g.add(body, top, bot);
        return g;
      }

      /* ── Capsule colors ── */
      const capsuleConfigs = [
        { c1: 0xe0f2fe, c2: 0xffffff },   // light blue / white
        { c1: 0xdcfce7, c2: 0xffffff },   // mint / white
        { c1: 0xbae6fd, c2: 0xe0f2fe },   // deeper blue
        { c1: 0xa7f3d0, c2: 0xdcfce7 },   // deeper mint
        { c1: 0xfef9c3, c2: 0xffffff },   // pale yellow
      ];

      const capsules = [];
      for (let i = 0; i < 12; i++) {
        const cfg = capsuleConfigs[i % capsuleConfigs.length];
        const matT = new THREE.MeshPhongMaterial({ color: cfg.c1, transparent: true, opacity: 0.55, shininess: 160 });
        const matB = new THREE.MeshPhongMaterial({ color: cfg.c2, transparent: true, opacity: 0.55, shininess: 160 });
        const cap = makeCapsule(0.32 + Math.random() * 0.18, 1.0 + Math.random() * 0.6, matT, matB);
        cap.position.set(
          (Math.random() - 0.5) * 44,
          (Math.random() - 0.5) * 28,
          (Math.random() - 0.5) * 10 - 8
        );
        cap.rotation.set(
          Math.random() * Math.PI,
          Math.random() * Math.PI,
          Math.random() * Math.PI * 2
        );
        cap._vy    = (Math.random() - 0.5) * 0.003;
        cap._rx    = (Math.random() - 0.5) * 0.008;
        cap._rz    = (Math.random() - 0.5) * 0.006;
        cap._phase = Math.random() * Math.PI * 2;
        capsules.push(cap);
        scene.add(cap);
      }

      /* ── Medical cross (flat, rounded) ── */
      function makeCross(size, mat) {
        const g = new THREE.Group();
        const h = new THREE.Mesh(new THREE.BoxGeometry(size * 2.8, size, size * 0.18), mat);
        const v = new THREE.Mesh(new THREE.BoxGeometry(size, size * 2.8, size * 0.18), mat);
        g.add(h, v);
        return g;
      }

      const crossMat1 = new THREE.MeshPhongMaterial({ color: 0x7dd3fc, transparent: true, opacity: 0.28, shininess: 100 });
      const crossMat2 = new THREE.MeshPhongMaterial({ color: 0x6ee7b7, transparent: true, opacity: 0.22, shininess: 100 });
      const crossMat3 = new THREE.MeshPhongMaterial({ color: 0x93c5fd, transparent: true, opacity: 0.2,  shininess: 100 });

      const crosses = [
        { m: makeCross(1.1, crossMat1), x:  14, y:  7, z: -6, sp: 0.004 },
        { m: makeCross(0.7, crossMat2), x: -17, y: -5, z: -10, sp: 0.003 },
        { m: makeCross(0.55, crossMat3), x:  18, y: -9, z: -12, sp: 0.005 },
        { m: makeCross(0.8, crossMat1), x: -10, y:  10, z: -8,  sp: 0.004 },
      ];
      crosses.forEach(c => { c.m.position.set(c.x, c.y, c.z); scene.add(c.m); });

      /* ── Soft pulse rings (wireframe torus) ── */
      const rings = [];
      const ringPositions = [
        [-18, 6, -14], [16, -7, -18], [0, 12, -20], [-8, -10, -16],
      ];
      ringPositions.forEach((pos, i) => {
        const mat = new THREE.MeshBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.12, wireframe: true });
        const ring = new THREE.Mesh(new THREE.TorusGeometry(2.2 + i * 0.3, 0.08, 8, 48), mat);
        ring.position.set(...pos);
        ring._phase = i * (Math.PI / 2);
        rings.push(ring);
        scene.add(ring);
      });

      /* ── Tiny floating spheres (like bubbles / cells) ── */
      const bubbles = [];
      for (let i = 0; i < 20; i++) {
        const r = 0.08 + Math.random() * 0.18;
        const mat = new THREE.MeshPhongMaterial({
          color: [0xbae6fd, 0xa7f3d0, 0xe0f2fe, 0xfef9c3][i % 4],
          transparent: true, opacity: 0.45, shininess: 180
        });
        const b = new THREE.Mesh(new THREE.SphereGeometry(r, 12, 12), mat);
        b.position.set(
          (Math.random() - 0.5) * 46,
          (Math.random() - 0.5) * 30,
          (Math.random() - 0.5) * 8 - 6
        );
        b._phase = Math.random() * Math.PI * 2;
        b._speed = 0.25 + Math.random() * 0.4;
        b._amp   = 0.3 + Math.random() * 0.8;
        bubbles.push(b);
        scene.add(b);
      }

      /* ── Resize ── */
      const onResize = () => {
        const w = window.innerWidth, h = window.innerHeight;
        renderer.setSize(w, h);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      };
      window.addEventListener("resize", onResize);

      /* ── Animate ── */
      const clock = new THREE.Clock();
      const animate = () => {
        animId = requestAnimationFrame(animate);
        const t = clock.getElapsedTime();

        capsules.forEach(c => {
          c.position.y += c._vy;
          if (c.position.y >  16) c._vy = -Math.abs(c._vy);
          if (c.position.y < -16) c._vy =  Math.abs(c._vy);
          c.rotation.x += c._rx;
          c.rotation.z += c._rz;
        });

        crosses.forEach(c => {
          c.m.rotation.z = Math.sin(t * c.sp * 400 + 1) * 0.06;
          c.m.position.y += Math.sin(t * 0.4 + c.x) * 0.002;
        });

        rings.forEach((ring, i) => {
          const pulse = 1 + 0.06 * Math.sin(t * 1.2 + ring._phase);
          ring.scale.set(pulse, pulse, 1);
          ring.material.opacity = 0.08 + 0.06 * Math.abs(Math.sin(t * 0.8 + ring._phase));
          ring.rotation.x = t * 0.05 * (i % 2 === 0 ? 1 : -1);
          ring.rotation.y = t * 0.04 * (i % 2 === 0 ? -1 : 1);
        });

        bubbles.forEach(b => {
          b.position.y += Math.sin(t * b._speed + b._phase) * b._amp * 0.003;
          b.position.x += Math.cos(t * b._speed * 0.6 + b._phase) * 0.001;
        });

        renderer.render(scene, camera);
      };
      animate();

      window.addEventListener("resize", onResize);
    };
    document.head.appendChild(script);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener("resize", () => {});
      if (renderer && container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
        renderer.dispose();
      }
    };
  }, []);

  return (
    <div ref={mountRef} style={{
      position: "fixed", inset: 0, zIndex: 0, pointerEvents: "none",
      background: "linear-gradient(160deg, #f0f9ff 0%, #e0f2fe 35%, #f0fdf4 70%, #f8fafc 100%)"
    }} />
  );
}

/* ══════════════ MAIN APP ══════════════ */
export default function LandingPage() {
  const [visible, setVisible] = useState({});

  useEffect(() => {
    const obs = new IntersectionObserver(
      entries => entries.forEach(e => { if (e.isIntersecting) setVisible(v => ({ ...v, [e.target.dataset.id]: true })); }),
      { threshold: 0.12 }
    );
    document.querySelectorAll("[data-id]").forEach(el => obs.observe(el));
    return () => obs.disconnect();
  }, []);

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif", color: "#0c2a3a", overflowX: "hidden", position: "relative" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@300;400;500;700&family=Fraunces:ital,wght@0,700;1,600&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; }
        ::-webkit-scrollbar { width: 5px; }
        ::-webkit-scrollbar-track { background: #e0f2fe; }
        ::-webkit-scrollbar-thumb { background: #0ea5e9; border-radius: 3px; }

        .nav {
          position: fixed; top: 0; left: 0; right: 0; z-index: 200;
          display: flex; align-items: center; justify-content: space-between;
          padding: 14px 48px;
          background: rgba(240,249,255,0.78);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(14,165,233,0.13);
          box-shadow: 0 2px 20px rgba(14,165,233,0.07);
        }
        .nav-logo { font-family:'Fraunces',serif; font-size:24px; color:#0369a1; }
        .nav-logo span { color:#10b981; }
        .nav-link { color:#475569; text-decoration:none; font-size:14px; font-weight:500; transition:color 0.2s; }
        .nav-link:hover { color:#0ea5e9; }

        .btn-p {
          display:inline-flex; align-items:center; gap:8px;
          padding:15px 34px; border-radius:14px;
          background:linear-gradient(135deg,#0284c7,#0ea5e9 60%,#38bdf8);
          color:#fff; font-weight:700; font-size:16px;
          border:none; cursor:pointer; text-decoration:none;
          box-shadow:0 4px 24px rgba(2,132,199,0.38);
          transition:all 0.3s;
        }
        .btn-p:hover { transform:translateY(-3px) scale(1.02); box-shadow:0 8px 36px rgba(2,132,199,0.5); }

        .btn-s {
          display:inline-flex; align-items:center; gap:8px;
          padding:15px 34px; border-radius:14px;
          background:rgba(255,255,255,0.82);
          color:#0369a1; font-weight:600; font-size:16px;
          border:1.5px solid rgba(2,132,199,0.22); cursor:pointer; text-decoration:none;
          backdrop-filter:blur(10px); transition:all 0.3s;
          box-shadow:0 2px 12px rgba(2,132,199,0.08);
        }
        .btn-s:hover { background:rgba(2,132,199,0.08); transform:translateY(-3px); }

        .hero-badge {
          display:inline-flex; align-items:center; gap:8px;
          background:rgba(2,132,199,0.09); border:1px solid rgba(2,132,199,0.22);
          padding:8px 18px; border-radius:100px;
          font-size:13px; font-weight:600; color:#0369a1;
          backdrop-filter:blur(8px);
        }
        .hero-title {
          font-family:'Fraunces',serif;
          font-size:clamp(44px,6.5vw,82px);
          line-height:1.05; color:#0c2a3a;
        }
        .grad { background:linear-gradient(135deg,#0284c7,#0ea5e9,#10b981); -webkit-background-clip:text; -webkit-text-fill-color:transparent; background-clip:text; }

        .glass {
          background:rgba(255,255,255,0.72);
          border:1px solid rgba(14,165,233,0.17);
          border-radius:24px;
          backdrop-filter:blur(22px);
          box-shadow:0 8px 40px rgba(14,165,233,0.1), inset 0 1px 0 rgba(255,255,255,0.9);
        }

        .feat-card {
          background:rgba(255,255,255,0.76); border:1px solid rgba(14,165,233,0.13);
          border-radius:22px; padding:32px; backdrop-filter:blur(18px);
          box-shadow:0 6px 28px rgba(14,165,233,0.08); position:relative; overflow:hidden;
          transition:box-shadow 0.3s;
        }
        .feat-card:hover { box-shadow:0 14px 50px rgba(14,165,233,0.17); }

        .why-card {
          background:rgba(255,255,255,0.8); border:1px solid rgba(16,185,129,0.13);
          border-radius:22px; padding:40px 32px; text-align:center;
          backdrop-filter:blur(18px); box-shadow:0 6px 28px rgba(16,185,129,0.07);
          position:relative; overflow:hidden;
        }

        .test-card {
          background:rgba(255,255,255,0.8); border:1px solid rgba(14,165,233,0.11);
          border-radius:22px; padding:28px; backdrop-filter:blur(18px);
          box-shadow:0 6px 28px rgba(14,165,233,0.07); position:relative;
        }

        .eyebrow { font-size:11px; font-weight:700; letter-spacing:3.5px; text-transform:uppercase; color:#0ea5e9; margin-bottom:10px; }
        .sec-title { font-family:'Fraunces',serif; font-size:clamp(30px,3.5vw,48px); color:#0c2a3a; line-height:1.15; }

        .chat-ai { background:linear-gradient(135deg,#e0f2fe,#bae6fd); border:1px solid rgba(14,165,233,0.22); color:#0369a1; padding:12px 16px; border-radius:16px 16px 16px 4px; font-size:14px; line-height:1.55; max-width:88%; }
        .chat-usr { background:linear-gradient(135deg,#dcfce7,#bbf7d0); border:1px solid rgba(16,185,129,0.22); color:#065f46; padding:12px 16px; border-radius:16px 16px 4px 16px; font-size:14px; line-height:1.55; max-width:88%; align-self:flex-end; }

        .grid-4 { display:grid; grid-template-columns:repeat(auto-fit,minmax(230px,1fr)); gap:22px; }
        .grid-3 { display:grid; grid-template-columns:repeat(auto-fit,minmax(270px,1fr)); gap:22px; }

        [data-id] { opacity:0; transform:translateY(34px); transition:opacity 0.7s ease,transform 0.7s ease; }
        [data-id].vis { opacity:1; transform:translateY(0); }

        @keyframes pulseRing { 0%{box-shadow:0 0 0 0 rgba(14,165,233,0.3);} 70%{box-shadow:0 0 0 12px rgba(14,165,233,0);} 100%{box-shadow:0 0 0 0 rgba(14,165,233,0);} }
        .pulse { animation:pulseRing 2.4s infinite; }

        .stat-num { font-family:'Fraunces',serif; font-size:30px; font-weight:700; color:#0c2a3a; }
        .stat-lbl { font-size:12px; color:#64748b; margin-top:2px; font-weight:500; }

        .cta-band {
          background:linear-gradient(135deg,#0369a1 0%,#0284c7 40%,#0891b2 70%,#059669 100%);
          position:relative; overflow:hidden;
        }
        .cta-band::before {
          content:''; position:absolute; inset:0;
          background:url("data:image/svg+xml,%3Csvg width='52' height='52' viewBox='0 0 52 52' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='%23ffffff' fill-opacity='0.04'%3E%3Cpath d='M28 26v-4h-4v4h-4v4h4v4h4v-4h4v-4h-4z'/%3E%3C/g%3E%3C/svg%3E");
        }

        @media(max-width:768px) { .hero-l{flex-direction:column!important;} .nav{padding:14px 20px;} .nav-links{display:none;} }
      `}</style>

      {/* ── 3D Background ── */}
      <HealthBg />

      {/* ── NAV ──
      <nav className="nav">
        <div className="nav-logo">Mindful<span>AI</span></div>
        <div className="nav-links" style={{ display:"flex", gap:32 }}>
          <a href="#features" className="nav-link">Features</a>
          <a href="#why" className="nav-link">Why Us</a>
          <a href="#testimonials" className="nav-link">Stories</a>
        </div>
        <div style={{ display:"flex", gap:12 }}>
          <a href="#" className="btn-s" style={{ padding:"10px 22px", fontSize:14, borderRadius:10 }}>Sign In</a>
          <a href="#" className="btn-p" style={{ padding:"10px 22px", fontSize:14, borderRadius:10 }}>Get Started →</a>
        </div>
      </nav> */}

      {/* ── HERO ── */}
      <section style={{ minHeight:"100vh", display:"flex", alignItems:"center", padding:"120px 48px 80px", position:"relative", zIndex:1 }}>
        <div style={{ maxWidth:1280, margin:"0 auto", width:"100%", display:"flex", alignItems:"center", gap:72 }} className="hero-l">
          <div style={{ flex:1 }}>
            <div className="hero-badge" style={{ marginBottom:24 }}>🏥 AI-Powered Mental Wellness Platform</div>
            <h1 className="hero-title" style={{ marginBottom:22 }}>
              AI For<br />
              <span className="grad">Mental Health</span><br />
              <em style={{ fontSize:"0.68em", color:"#0369a1", fontStyle:"italic" }}>Companion</em>
            </h1>
            <p style={{ fontSize:17, color:"#475569", maxWidth:480, lineHeight:1.75, marginBottom:36 }}>
              Talk to our empathetic AI, connect with licensed therapists via video/voice, track your mood, and build lasting mental wellness habits. Secure, private, professional.
            </p>
            <div style={{ display:"flex", gap:14, flexWrap:"wrap", marginBottom:48 }}>
              <a href="#" className="btn-p">Get Started <span>→</span></a>
              <a href="#" className="btn-s">Sign In</a>
            </div>
            <div style={{ display:"flex", gap:40 }}>
              {[["10K+","Active Users"],["4.9 ⭐","User Rating"],["24/7","AI Support"]].map(([n,l])=>(
                <div key={l}>
                  <div className="stat-num">{n}</div>
                  <div className="stat-lbl">{l}</div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ flex:1, display:"flex", justifyContent:"center" }}>
            <TiltCard strength={9} style={{ width:"100%", maxWidth:420 }}>
              <div className="glass" style={{ padding:32 }}>
                <div style={{ display:"flex", alignItems:"center", gap:12, marginBottom:24 }}>
                  <div className="pulse" style={{ width:42, height:42, borderRadius:"50%", background:"linear-gradient(135deg,#0284c7,#10b981)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:20, boxShadow:"0 0 0 3px rgba(2,132,199,0.18)" }}>🤖</div>
                  <div>
                    <div style={{ fontWeight:700, fontSize:15, color:"#0c2a3a" }}>MindfulAI Assistant</div>
                    <div style={{ fontSize:12, color:"#10b981", display:"flex", alignItems:"center", gap:5 }}>
                      <span style={{ width:7, height:7, borderRadius:"50%", background:"#10b981", display:"inline-block" }} /> Online · Licensed Support
                    </div>
                  </div>
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:24 }}>
                  <div className="chat-ai">Hi! I'm here to support you. How are you feeling today? 💙</div>
                  <div className="chat-usr">I've been feeling anxious lately...</div>
                  <div className="chat-ai">I understand. You're not alone — let's explore this together 🌿</div>
                </div>
                <div style={{ background:"linear-gradient(135deg,#f0f9ff,#ecfdf5)", borderRadius:16, padding:"16px 18px", border:"1px solid rgba(14,165,233,0.14)" }}>
                  <div style={{ fontSize:11, fontWeight:700, letterSpacing:2, textTransform:"uppercase", color:"#0369a1", marginBottom:12 }}>Weekly Mood Vitals</div>
                  <div style={{ display:"flex", alignItems:"flex-end", gap:5, height:44 }}>
                    {[38,55,42,72,58,80,66].map((h,i)=>(
                      <div key={i} style={{ flex:1, height:`${h}%`, borderRadius:5, background:`linear-gradient(to top,#0284c7,#10b981)`, opacity:0.55+i*0.06 }} />
                    ))}
                  </div>
                  <div style={{ display:"flex", marginTop:6 }}>
                    {["M","T","W","T","F","S","S"].map((d,i)=>(<div key={i} style={{ flex:1, textAlign:"center", fontSize:10, color:"#94a3b8", fontWeight:600 }}>{d}</div>))}
                  </div>
                </div>
                <div style={{ marginTop:16, display:"flex", alignItems:"center", gap:10 }}>
                  <span style={{ fontSize:16 }}>💓</span>
                  <div style={{ flex:1, height:32, background:"rgba(16,185,129,0.06)", borderRadius:8, overflow:"hidden", border:"1px solid rgba(16,185,129,0.14)" }}>
                    <svg viewBox="0 0 200 32" preserveAspectRatio="none" style={{ width:"100%", height:"100%" }}>
                      <polyline points="0,16 30,16 45,16 55,4 65,28 75,16 90,16 105,16 115,8 125,24 135,16 200,16"
                        fill="none" stroke="#10b981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" opacity="0.65" />
                    </svg>
                  </div>
                  <span style={{ fontSize:12, color:"#10b981", fontWeight:700 }}>72 bpm</span>
                </div>
              </div>
            </TiltCard>
          </div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section id="features" style={{ padding:"100px 48px", position:"relative", zIndex:1 }}>
        <div style={{ maxWidth:1280, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:60 }} data-id="fh" className={visible["fh"]?"vis":""}>
            <div className="eyebrow">Features</div>
            <h2 className="sec-title">Comprehensive Mental <span className="grad">Wellness Tools</span></h2>
            <p style={{ color:"#64748b", marginTop:14, fontSize:16, maxWidth:520, margin:"14px auto 0" }}>Everything you need for better mental health in one secure, beautiful platform.</p>
          </div>
          <div className="grid-4">
            {features.map((f,i)=>(
              <div key={i} data-id={`f${i}`} className={visible[`f${i}`]?"vis":""} style={{ transitionDelay:`${i*0.1}s` }}>
                <TiltCard>
                  <div className="feat-card">
                    <div style={{ position:"absolute", width:130, height:130, borderRadius:"50%", background:f.glow, top:-40, right:-40, filter:"blur(48px)", pointerEvents:"none" }} />
                    <div style={{ fontSize:42, marginBottom:16 }}>{f.emoji}</div>
                    <div style={{ fontSize:19, fontWeight:700, color:"#0c2a3a", marginBottom:8 }}>{f.title}</div>
                    <div style={{ fontSize:14, color:"#64748b", lineHeight:1.65 }}>{f.desc}</div>
                    <div style={{ marginTop:20, width:44, height:3, borderRadius:2, background:`linear-gradient(90deg,${f.color},transparent)` }} />
                  </div>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── WHY ── */}
      <section id="why" style={{ padding:"100px 48px", position:"relative", zIndex:1 }}>
        <div style={{ maxWidth:1280, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:60 }} data-id="wh" className={visible["wh"]?"vis":""}>
            <div className="eyebrow">Why Us</div>
            <h2 className="sec-title">Why Choose <span className="grad">MindfulAI</span></h2>
            <p style={{ color:"#64748b", marginTop:14, fontSize:16 }}>Trusted by thousands for professional mental health support</p>
          </div>
          <div className="grid-3">
            {why.map((w,i)=>(
              <div key={i} data-id={`w${i}`} className={visible[`w${i}`]?"vis":""} style={{ transitionDelay:`${i*0.15}s` }}>
                <TiltCard>
                  <div className="why-card">
                    <div style={{ position:"absolute", inset:0, background:"linear-gradient(135deg,rgba(14,165,233,0.04) 0%,rgba(16,185,129,0.03) 100%)", borderRadius:22, pointerEvents:"none" }} />
                    <div style={{ width:60, height:60, borderRadius:18, background:"linear-gradient(135deg,#e0f2fe,#dcfce7)", display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, margin:"0 auto 20px", boxShadow:"0 4px 16px rgba(14,165,233,0.13)" }}>{w.emoji}</div>
                    <div style={{ fontSize:19, fontWeight:700, color:"#0c2a3a", marginBottom:10 }}>{w.title}</div>
                    <div style={{ fontSize:14, color:"#64748b", lineHeight:1.7 }}>{w.description}</div>
                  </div>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section id="testimonials" style={{ padding:"100px 48px", position:"relative", zIndex:1 }}>
        <div style={{ maxWidth:1100, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:60 }} data-id="th" className={visible["th"]?"vis":""}>
            <div className="eyebrow">Testimonials</div>
            <h2 className="sec-title">User <span className="grad">Stories</span></h2>
          </div>
          <div className="grid-3">
            {testimonials.map((t,i)=>(
              <div key={i} data-id={`t${i}`} className={visible[`t${i}`]?"vis":""} style={{ transitionDelay:`${i*0.15}s` }}>
                <TiltCard>
                  <div className="test-card">
                    <div style={{ position:"absolute", top:0, left:0, right:0, height:3, background:"linear-gradient(90deg,#0284c7,#10b981)", borderRadius:"22px 22px 0 0" }} />
                    <div style={{ color:"#fbbf24", fontSize:16, marginBottom:14, letterSpacing:2 }}>★★★★★</div>
                    <p style={{ fontSize:14, color:"#475569", lineHeight:1.75, fontStyle:"italic", marginBottom:18 }}>"{t.text}"</p>
                    <div style={{ fontWeight:700, color:"#0c2a3a", fontSize:15 }}>{t.name}</div>
                    <div style={{ fontSize:12, color:"#94a3b8", marginTop:2 }}>{t.role}</div>
                  </div>
                </TiltCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA ── */}
      <section className="cta-band" style={{ padding:"100px 48px", zIndex:1, position:"relative" }}>
        <div style={{ maxWidth:820, margin:"0 auto", textAlign:"center", position:"relative", zIndex:1 }} data-id="cta" className={visible["cta"]?"vis":""}>
          <div style={{ fontSize:11, fontWeight:700, letterSpacing:3.5, textTransform:"uppercase", color:"rgba(186,230,253,0.9)", marginBottom:12 }}>Start Today</div>
          <h2 style={{ fontFamily:"'Fraunces',serif", fontSize:"clamp(30px,4vw,52px)", color:"#fff", lineHeight:1.15, marginBottom:18 }}>
            Ready to Start Your<br />Mental Wellness Journey?
          </h2>
          <p style={{ color:"rgba(186,230,253,0.85)", fontSize:18, marginBottom:44, lineHeight:1.7 }}>
            Join thousands of users who've already improved their mental health with MindfulAI
          </p>
          <div style={{ display:"flex", gap:16, justifyContent:"center", flexWrap:"wrap" }}>
            <a href="#" style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"16px 38px", borderRadius:14, background:"#fff", color:"#0284c7", fontWeight:700, fontSize:16, textDecoration:"none", boxShadow:"0 4px 24px rgba(0,0,0,0.14)", transition:"all 0.3s" }}
              onMouseEnter={e=>e.currentTarget.style.transform="translateY(-3px)"}
              onMouseLeave={e=>e.currentTarget.style.transform="translateY(0)"}>Get Started →</a>
            <a href="#" style={{ display:"inline-flex", alignItems:"center", gap:8, padding:"16px 38px", borderRadius:14, background:"rgba(255,255,255,0.12)", color:"#fff", fontWeight:600, fontSize:16, border:"1.5px solid rgba(255,255,255,0.28)", textDecoration:"none", backdropFilter:"blur(10px)", transition:"all 0.3s" }}
              onMouseEnter={e=>e.currentTarget.style.background="rgba(255,255,255,0.2)"}
              onMouseLeave={e=>e.currentTarget.style.background="rgba(255,255,255,0.12)"}>Sign In</a>
          </div>
        </div>
      </section>
    </div>
  );
}