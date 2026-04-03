import React from 'react';
import { Link } from 'react-router-dom';
import { Brain, Mail, Phone, MapPin, Facebook, Twitter, Linkedin, Github } from 'lucide-react';
import { motion } from 'framer-motion';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', to: '/' },
    { name: 'Features', to: '/features' },
    { name: 'About', to: '/about' },
  ];

  const resources = [
    { name: 'Privacy Policy', to: '#' },
    { name: 'Terms of Service', to: '#' },
    { name: 'Contact Us', to: '#' },
    { name: 'FAQ', to: '#' },
  ];

  const social = [
    { icon: Facebook, label: 'Facebook', href: '#', color: '#0ea5e9' },
    { icon: Twitter, label: 'Twitter', href: '#', color: '#38bdf8' },
    { icon: Linkedin, label: 'LinkedIn', href: '#', color: '#0284c7' },
    { icon: Github, label: 'GitHub', href: '#', color: '#10b981' },
  ];

  const stagger = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1, delayChildren: 0.15 } },
  };
  const item = {
    hidden: { opacity: 0, y: 18 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.55, ease: 'easeOut' } },
  };

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fraunces:wght@700&display=swap');

        .ft-root {
          font-family: 'DM Sans', sans-serif;
          background: linear-gradient(170deg, #0c2a3a 0%, #0a2233 50%, #062018 100%);
          color: #cbd5e1;
          position: relative;
          overflow: hidden;
        }

        /* top decorative wave divider */
        .ft-wave {
          display: block; width: 100%; line-height: 0;
          margin-bottom: -2px;
        }

        /* subtle grid texture */
        .ft-root::before {
          content: '';
          position: absolute; inset: 0; pointer-events: none;
          background-image:
            linear-gradient(rgba(14,165,233,0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(14,165,233,0.03) 1px, transparent 1px);
          background-size: 48px 48px;
        }

        /* floating orb accents */
        .ft-orb {
          position: absolute; border-radius: 50%;
          filter: blur(80px); pointer-events: none;
        }

        .ft-inner {
          max-width: 1280px; margin: 0 auto;
          padding: 72px 48px 0;
          position: relative; z-index: 1;
        }

        /* ── brand col ── */
        .ft-logo {
          display: inline-flex; align-items: center; gap: 10px;
          text-decoration: none; margin-bottom: 18px;
        }
        .ft-logo-icon {
          width: 44px; height: 44px; border-radius: 13px;
          background: linear-gradient(135deg, #0284c7, #0ea5e9 60%, #10b981);
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 18px rgba(2,132,199,0.4);
          flex-shrink: 0;
          transition: transform 0.3s, box-shadow 0.3s;
        }
        .ft-logo:hover .ft-logo-icon { transform: rotate(-6deg) scale(1.08); box-shadow: 0 6px 24px rgba(2,132,199,0.55); }
        .ft-logo-text {
          font-family: 'Fraunces', serif; font-size: 22px; font-weight: 700;
          background: linear-gradient(135deg, #7dd3fc, #38bdf8, #6ee7b7);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }

        .ft-tagline {
          font-size: 14px; color: #64748b; line-height: 1.75; max-width: 260px; margin-bottom: 22px;
        }

        /* social icons */
        .ft-social { display: flex; gap: 10px; flex-wrap: wrap; }
        .ft-soc-btn {
          width: 38px; height: 38px; border-radius: 11px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          display: flex; align-items: center; justify-content: center;
          color: #64748b; transition: all 0.25s; text-decoration: none;
        }
        .ft-soc-btn:hover {
          background: rgba(14,165,233,0.12);
          border-color: rgba(14,165,233,0.3);
          color: #38bdf8;
          transform: translateY(-3px);
          box-shadow: 0 4px 14px rgba(14,165,233,0.2);
        }

        /* ── column headers ── */
        .ft-col-title {
          font-size: 12px; font-weight: 700; letter-spacing: 2.5px;
          text-transform: uppercase; color: #38bdf8;
          margin-bottom: 20px;
          display: flex; align-items: center; gap: 8px;
        }
        .ft-col-title::after {
          content: ''; flex: 1; height: 1px;
          background: linear-gradient(90deg, rgba(56,189,248,0.35), transparent);
        }

        /* links */
        .ft-link {
          display: flex; align-items: center; gap: 8px;
          font-size: 14px; color: #64748b; text-decoration: none;
          padding: 5px 0; transition: color 0.2s, gap 0.2s;
        }
        .ft-link::before {
          content: '›'; font-size: 16px; color: #0ea5e9;
          opacity: 0; transition: opacity 0.2s;
          flex-shrink: 0;
        }
        .ft-link:hover { color: #bae6fd; gap: 12px; }
        .ft-link:hover::before { opacity: 1; }

        /* contact rows */
        .ft-contact-row {
          display: flex; align-items: flex-start; gap: 12px;
          margin-bottom: 16px;
        }
        .ft-contact-icon {
          width: 34px; height: 34px; border-radius: 10px; flex-shrink: 0;
          background: rgba(14,165,233,0.1);
          border: 1px solid rgba(14,165,233,0.18);
          display: flex; align-items: center; justify-content: center;
          margin-top: 1px;
        }
        .ft-contact-text {
          font-size: 14px; color: #64748b; line-height: 1.5;
          text-decoration: none; transition: color 0.2s;
        }
        .ft-contact-text:hover { color: #7dd3fc; }

        /* newsletter strip */
        .ft-nl {
          margin: 0 48px;
          background: linear-gradient(135deg, rgba(2,132,199,0.14), rgba(16,185,129,0.1));
          border: 1px solid rgba(14,165,233,0.18);
          border-radius: 20px;
          padding: 28px 36px;
          display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 20px;
          position: relative; z-index: 1; overflow: hidden;
        }
        .ft-nl::before {
          content: '✚';
          position: absolute; right: 24px; top: 50%; transform: translateY(-50%);
          font-size: 80px; color: rgba(14,165,233,0.06); pointer-events: none;
          font-weight: 900; line-height: 1;
        }
        .ft-nl-title { font-family: 'Fraunces', serif; font-size: 18px; color: #e2e8f0; margin-bottom: 4px; }
        .ft-nl-sub { font-size: 13px; color: #64748b; }
        .ft-nl-form { display: flex; gap: 10px; flex-wrap: wrap; }
        .ft-nl-input {
          padding: 10px 16px; border-radius: 11px; font-size: 14px;
          background: rgba(255,255,255,0.06);
          border: 1.5px solid rgba(14,165,233,0.2);
          color: #e2e8f0; outline: none; width: 220px;
          transition: border-color 0.2s, background 0.2s;
          font-family: 'DM Sans', sans-serif;
        }
        .ft-nl-input::placeholder { color: #475569; }
        .ft-nl-input:focus { border-color: rgba(14,165,233,0.5); background: rgba(255,255,255,0.09); }
        .ft-nl-btn {
          padding: 10px 22px; border-radius: 11px; font-size: 14px; font-weight: 700;
          background: linear-gradient(135deg, #0284c7, #0ea5e9 60%, #38bdf8);
          color: #fff; border: none; cursor: pointer;
          box-shadow: 0 3px 14px rgba(2,132,199,0.4);
          transition: all 0.25s; white-space: nowrap;
          font-family: 'DM Sans', sans-serif;
        }
        .ft-nl-btn:hover { transform: translateY(-2px); box-shadow: 0 6px 20px rgba(2,132,199,0.5); }

        /* divider */
        .ft-divider {
          margin: 0 48px;
          height: 1px;
          background: linear-gradient(90deg, transparent, rgba(14,165,233,0.2) 20%, rgba(16,185,129,0.15) 80%, transparent);
          position: relative; z-index: 1;
        }

        /* bottom bar */
        .ft-bottom {
          max-width: 1280px; margin: 0 auto;
          padding: 22px 48px 32px;
          display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap; gap: 14px;
          position: relative; z-index: 1;
        }
        .ft-copy { font-size: 13px; color: #475569; }
        .ft-copy span { color: #0ea5e9; font-weight: 600; }
        .ft-bottom-links { display: flex; gap: 24px; flex-wrap: wrap; }
        .ft-bottom-link {
          font-size: 13px; color: #475569; text-decoration: none; transition: color 0.2s;
        }
        .ft-bottom-link:hover { color: #7dd3fc; }

        /* trust badges */
        .ft-badges { display: flex; gap: 10px; flex-wrap: wrap; }
        .ft-badge {
          display: flex; align-items: center; gap: 6px;
          padding: 5px 12px; border-radius: 100px;
          background: rgba(255,255,255,0.04);
          border: 1px solid rgba(255,255,255,0.07);
          font-size: 11px; font-weight: 600; color: #64748b;
        }
        .ft-badge span { font-size: 13px; }

        .ft-grid {
          display: grid;
          grid-template-columns: 1.4fr 1fr 1fr 1.3fr;
          gap: 48px; margin-bottom: 56px;
        }
        @media(max-width:900px) { .ft-grid { grid-template-columns: 1fr 1fr; gap: 36px; } }
        @media(max-width:560px) {
          .ft-grid { grid-template-columns: 1fr; }
          .ft-inner { padding: 48px 20px 0; }
          .ft-nl { margin: 0 20px; padding: 22px 20px; }
          .ft-divider { margin: 0 20px; }
          .ft-bottom { padding: 20px 20px 28px; }
        }
      `}</style>

      {/* wave top edge */}
      <div style={{ lineHeight: 0, background: 'linear-gradient(160deg,#f0f9ff 0%,#e0f2fe 35%,#f0fdf4 70%,#f8fafc 100%)' }}>
        <svg viewBox="0 0 1440 56" xmlns="http://www.w3.org/2000/svg" style={{ display:'block', width:'100%' }}>
          <path d="M0,32 C240,56 480,8 720,28 C960,48 1200,12 1440,32 L1440,56 L0,56 Z"
            fill="#0c2a3a" opacity="0.98" />
        </svg>
      </div>

      <footer className="ft-root">
        {/* background orbs */}
        <div className="ft-orb" style={{ width:500, height:500, background:'radial-gradient(circle,rgba(2,132,199,0.12) 0%,transparent 70%)', top:-100, left:-100 }} />
        <div className="ft-orb" style={{ width:400, height:400, background:'radial-gradient(circle,rgba(16,185,129,0.1) 0%,transparent 70%)', bottom:0, right:-80 }} />
        <div className="ft-orb" style={{ width:300, height:300, background:'radial-gradient(circle,rgba(56,189,248,0.07) 0%,transparent 70%)', top:'40%', left:'45%' }} />

        {/* ── Main columns ── */}
        <div className="ft-inner">
          <motion.div
            className="ft-grid"
            variants={stagger} initial="hidden"
            whileInView="visible" viewport={{ once:true, margin:'-80px' }}
          >
            {/* Brand */}
            <motion.div variants={item}>
              <Link to="/" className="ft-logo">
                <div className="ft-logo-icon"><Brain size={22} color="#fff" strokeWidth={2.2} /></div>
                <span className="ft-logo-text">MindfulAI</span>
              </Link>
              <p className="ft-tagline">
                Your personal mental health companion powered by AI. Accessible support whenever you need it.
              </p>
              <div className="ft-social">
                {social.map((s, i) => (
                  <motion.a key={i} href={s.href} className="ft-soc-btn" aria-label={s.label}
                    whileHover={{ scale:1.1 }} whileTap={{ scale:0.95 }}>
                    <s.icon size={16} />
                  </motion.a>
                ))}
              </div>

              {/* trust badges */}
              <div className="ft-badges" style={{ marginTop:20 }}>
                <div className="ft-badge"><span>🔒</span> HIPAA Safe</div>
                <div className="ft-badge"><span>✅</span> Licensed</div>
                <div className="ft-badge"><span>🛡️</span> Encrypted</div>
              </div>
            </motion.div>

            {/* Quick Links */}
            <motion.div variants={item}>
              <div className="ft-col-title">Quick Links</div>
              <ul style={{ listStyle:'none', padding:0, margin:0 }}>
                {quickLinks.map((l, i) => (
                  <li key={i}><Link to={l.to} className="ft-link">{l.name}</Link></li>
                ))}
              </ul>
            </motion.div>

            {/* Resources */}
            <motion.div variants={item}>
              <div className="ft-col-title">Resources</div>
              <ul style={{ listStyle:'none', padding:0, margin:0 }}>
                {resources.map((l, i) => (
                  <li key={i}><Link to={l.to} className="ft-link">{l.name}</Link></li>
                ))}
              </ul>
            </motion.div>

            {/* Contact */}
            <motion.div variants={item}>
              <div className="ft-col-title">Contact</div>
              <div className="ft-contact-row">
                <div className="ft-contact-icon"><Mail size={15} color="#38bdf8" /></div>
                <a href="mailto:support@mindfulai.com" className="ft-contact-text">support@mindfulai.com</a>
              </div>
              <div className="ft-contact-row">
                <div className="ft-contact-icon"><Phone size={15} color="#38bdf8" /></div>
                <a href="tel:+1234567890" className="ft-contact-text">+1 (234) 567-890</a>
              </div>
              <div className="ft-contact-row">
                <div className="ft-contact-icon"><MapPin size={15} color="#38bdf8" /></div>
                <span className="ft-contact-text">San Francisco, CA 94105</span>
              </div>

              {/* availability pill */}
              <div style={{ display:'flex', alignItems:'center', gap:8, marginTop:6, padding:'9px 14px', borderRadius:12, background:'rgba(16,185,129,0.08)', border:'1px solid rgba(16,185,129,0.18)', width:'fit-content' }}>
                <span style={{ width:8, height:8, borderRadius:'50%', background:'#10b981', display:'inline-block', boxShadow:'0 0 0 3px rgba(16,185,129,0.25)', flexShrink:0 }} />
                <span style={{ fontSize:12, fontWeight:600, color:'#6ee7b7' }}>24/7 AI Support Available</span>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* ── Divider ── */}
        <div className="ft-divider" style={{ margin:'0 48px', marginBottom:0 }} />

        {/* ── Bottom bar ── */}
        <motion.div
          className="ft-bottom"
          initial={{ opacity:0 }} whileInView={{ opacity:1 }}
          viewport={{ once:true }} transition={{ duration:0.5, delay:0.2 }}
        >
          <p className="ft-copy">
            © {new Date().getFullYear()} <span>MindfulAI</span>. All rights reserved. Caring for your mind, every day 💙
          </p>
          <div className="ft-bottom-links">
            <Link to="#" className="ft-bottom-link">Privacy Policy</Link>
            <Link to="#" className="ft-bottom-link">Terms of Service</Link>
            <Link to="#" className="ft-bottom-link">Sitemap</Link>
          </div>
        </motion.div>
      </footer>
    </>
  );
};

export default Footer;