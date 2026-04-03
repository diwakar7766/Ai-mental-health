import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Brain, LogOut, Settings, User } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import useAuthStore from '../store/authStore';

const Navbar = () => {
  const [isOpen, setIsOpen]         = useState(false);
  const [showUserMenu, setShowUserMenu] = useState(false);
  const [scrolled, setScrolled]     = useState(false);
  const menuRef = useRef(null);
  const { user, isAuthenticated, logout } = useAuthStore();
  const navigate = useNavigate();

  /* scroll shadow */
  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', fn);
    return () => window.removeEventListener('scroll', fn);
  }, []);

  /* click-outside to close user menu */
  useEffect(() => {
    const fn = (e) => { if (menuRef.current && !menuRef.current.contains(e.target)) setShowUserMenu(false); };
    document.addEventListener('mousedown', fn);
    return () => document.removeEventListener('mousedown', fn);
  }, []);

  const handleLogout = () => { logout(); navigate('/'); setShowUserMenu(false); };

  const navLinks = [
    { to: '/',        label: 'Home'     },
    { to: '/features',label: 'Features' },
    { to: '/about',   label: 'About'    },
    { to: '/contact',   label: 'Contact'    },
    ...(user?.subscriptionTier === 'premium' ? [{ to: '/premium-care', label: 'Premium Care' }] : []),
  ];

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fraunces:wght@700&display=swap');

        .nb-root {
          position: sticky; top: 0; z-index: 500;
          font-family: 'DM Sans', sans-serif;
          transition: box-shadow 0.3s, background 0.3s;
        }
        .nb-root.scrolled {
          box-shadow: 0 4px 32px rgba(14,165,233,0.1), 0 1px 0 rgba(14,165,233,0.12);
        }

        /* glass bar */
        .nb-bar {
          background: rgba(240,249,255,0.82);
          backdrop-filter: blur(22px);
          border-bottom: 1px solid rgba(14,165,233,0.13);
        }

        .nb-inner {
          max-width: 1280px; margin: 0 auto;
          padding: 0 40px;
          height: 66px;
          display: flex; align-items: center; justify-content: space-between;
        }

        /* logo */
        .nb-logo {
          display: flex; align-items: center; gap: 10px;
          text-decoration: none;
          user-select: none;
        }
        .nb-logo-icon {
          width: 40px; height: 40px; border-radius: 12px;
          background: linear-gradient(135deg, #0284c7 0%, #0ea5e9 60%, #10b981 100%);
          display: flex; align-items: center; justify-content: center;
          box-shadow: 0 4px 14px rgba(2,132,199,0.35);
          transition: transform 0.3s, box-shadow 0.3s;
          flex-shrink: 0;
        }
        .nb-logo:hover .nb-logo-icon { transform: rotate(-6deg) scale(1.08); box-shadow: 0 6px 20px rgba(2,132,199,0.45); }
        .nb-logo-text {
          font-family: 'Fraunces', serif;
          font-size: 20px; font-weight: 700;
          background: linear-gradient(135deg, #0284c7, #0ea5e9, #10b981);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent; background-clip: text;
        }

        /* nav links */
        .nb-links { display: flex; align-items: center; gap: 4px; }
        .nb-link {
          position: relative;
          padding: 7px 14px; border-radius: 10px;
          font-size: 14px; font-weight: 500; color: #475569;
          text-decoration: none; transition: color 0.2s, background 0.2s;
          white-space: nowrap;
        }
        .nb-link::after {
          content: '';
          position: absolute; bottom: 4px; left: 50%; right: 50%;
          height: 2px; border-radius: 2px;
          background: linear-gradient(90deg, #0284c7, #10b981);
          transition: left 0.25s ease, right 0.25s ease;
        }
        .nb-link:hover { color: #0284c7; background: rgba(2,132,199,0.07); }
        .nb-link:hover::after { left: 14px; right: 14px; }

        /* premium pill */
        .nb-premium-link {
          background: linear-gradient(135deg, rgba(2,132,199,0.08), rgba(16,185,129,0.08));
          border: 1px solid rgba(2,132,199,0.2);
          color: #0369a1 !important;
        }
        .nb-premium-link:hover { background: linear-gradient(135deg, rgba(2,132,199,0.14), rgba(16,185,129,0.14)) !important; }

        /* auth buttons */
        .nb-btn-login {
          padding: 8px 18px; border-radius: 10px;
          font-size: 14px; font-weight: 600; color: #0369a1;
          text-decoration: none; transition: all 0.2s;
          border: 1.5px solid transparent;
        }
        .nb-btn-login:hover { background: rgba(2,132,199,0.08); border-color: rgba(2,132,199,0.2); }

        .nb-btn-cta {
          padding: 9px 22px; border-radius: 11px;
          font-size: 14px; font-weight: 700; color: #fff;
          text-decoration: none;
          background: linear-gradient(135deg, #0284c7, #0ea5e9 60%, #38bdf8);
          box-shadow: 0 3px 16px rgba(2,132,199,0.38);
          transition: all 0.25s; white-space: nowrap;
        }
        .nb-btn-cta:hover { transform: translateY(-2px) scale(1.02); box-shadow: 0 6px 24px rgba(2,132,199,0.5); }

        /* user avatar button */
        .nb-avatar-btn {
          display: flex; align-items: center; gap: 9px;
          padding: 6px 10px 6px 6px; border-radius: 12px;
          background: rgba(255,255,255,0.6);
          border: 1.5px solid rgba(14,165,233,0.18);
          cursor: pointer; transition: all 0.2s;
          backdrop-filter: blur(10px);
        }
        .nb-avatar-btn:hover { background: rgba(255,255,255,0.9); border-color: rgba(2,132,199,0.35); box-shadow: 0 2px 14px rgba(2,132,199,0.12); }
        .nb-avatar {
          width: 32px; height: 32px; border-radius: 10px;
          background: linear-gradient(135deg, #0284c7, #10b981);
          display: flex; align-items: center; justify-content: center;
          color: #fff; font-weight: 700; font-size: 14px;
          flex-shrink: 0;
          box-shadow: 0 2px 8px rgba(2,132,199,0.3);
        }
        .nb-avatar-name { font-size: 13px; font-weight: 600; color: #0c2a3a; max-width: 90px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
        .nb-chevron { font-size: 10px; color: #94a3b8; transition: transform 0.2s; }
        .nb-avatar-btn[aria-expanded="true"] .nb-chevron { transform: rotate(180deg); }

        /* dropdown */
        .nb-dropdown {
          position: absolute; top: calc(100% + 10px); right: 0;
          width: 220px;
          background: rgba(248,252,255,0.97);
          border: 1px solid rgba(14,165,233,0.15);
          border-radius: 18px;
          backdrop-filter: blur(24px);
          box-shadow: 0 16px 48px rgba(14,165,233,0.14), 0 2px 8px rgba(0,0,0,0.06);
          overflow: hidden;
          z-index: 600;
        }
        .nb-dd-header {
          padding: 14px 16px 12px;
          background: linear-gradient(135deg, rgba(224,242,254,0.6), rgba(220,252,231,0.4));
          border-bottom: 1px solid rgba(14,165,233,0.1);
        }
        .nb-dd-name { font-size: 14px; font-weight: 700; color: #0c2a3a; }
        .nb-dd-email { font-size: 12px; color: #64748b; margin-top: 1px; }
        .nb-dd-tier {
          display: inline-flex; align-items: center; gap: 4px;
          margin-top: 6px; padding: 3px 8px; border-radius: 100px;
          font-size: 11px; font-weight: 700;
          background: rgba(2,132,199,0.1); color: #0369a1;
          border: 1px solid rgba(2,132,199,0.18);
        }
        .nb-dd-item {
          display: flex; align-items: center; gap: 10px;
          padding: 11px 16px;
          font-size: 14px; font-weight: 500; color: #334155;
          text-decoration: none; transition: background 0.15s;
          cursor: pointer; border: none; background: none; width: 100%; text-align: left;
        }
        .nb-dd-item:hover { background: rgba(14,165,233,0.07); color: #0284c7; }
        .nb-dd-item.danger { color: #dc2626; }
        .nb-dd-item.danger:hover { background: rgba(220,38,38,0.06); color: #b91c1c; }
        .nb-dd-icon { width: 30px; height: 30px; border-radius: 8px; display: flex; align-items: center; justify-content: center; flex-shrink: 0; }
        .nb-dd-divider { height: 1px; background: rgba(14,165,233,0.08); margin: 2px 0; }

        /* mobile menu */
        .nb-mobile {
          background: rgba(240,249,255,0.97);
          border-top: 1px solid rgba(14,165,233,0.1);
          backdrop-filter: blur(22px);
          padding: 12px 20px 20px;
        }
        .nb-m-link {
          display: flex; align-items: center; gap: 10px;
          padding: 12px 16px; border-radius: 12px; margin-bottom: 4px;
          font-size: 15px; font-weight: 500; color: #334155;
          text-decoration: none; transition: all 0.2s;
        }
        .nb-m-link:hover { background: rgba(2,132,199,0.08); color: #0284c7; }
        .nb-m-divider { height: 1px; background: rgba(14,165,233,0.1); margin: 10px 0; }

        /* mobile hamburger */
        .nb-ham { padding: 8px; border-radius: 10px; color: #475569; cursor: pointer; transition: background 0.2s; border: none; background: none; }
        .nb-ham:hover { background: rgba(2,132,199,0.1); color: #0284c7; }

        /* pulse on avatar */
        @keyframes nbPulse { 0%,100%{box-shadow:0 2px 8px rgba(2,132,199,0.3);} 50%{box-shadow:0 2px 16px rgba(2,132,199,0.55);} }
        .nb-avatar { animation: nbPulse 3s ease-in-out infinite; }

        @media (max-width:768px) { .nb-inner { padding: 0 16px; } }
      `}</style>

      <nav className={`nb-root${scrolled ? ' scrolled' : ''}`}>
        <div className="nb-bar">
          <div className="nb-inner">

            {/* ── Logo ── */}
            <Link to="/" className="nb-logo">
              <div className="nb-logo-icon">
                <Brain size={20} color="#fff" strokeWidth={2.2} />
              </div>
              <span className="nb-logo-text">MindfulAI</span>
            </Link>

            {/* ── Desktop links ── */}
            <div className="nb-links" style={{ display:'flex' }}>
              {navLinks.map(l => (
                <Link key={l.to} to={l.to}
                  className={`nb-link${l.label === 'Premium Care' ? ' nb-premium-link' : ''}`}>
                  {l.label === 'Premium Care' ? '⭐ ' : ''}{l.label}
                </Link>
              ))}
            </div>

            {/* ── Right side ── */}
            <div style={{ display:'flex', alignItems:'center', gap:10 }}>
              {!isAuthenticated ? (
                <>
                  <Link to="/login" className="nb-btn-login">Sign In</Link>
                  <Link to="/register" className="nb-btn-cta">Get Started →</Link>
                </>
              ) : (
                <div style={{ position:'relative' }} ref={menuRef}>
                  <button
                    className="nb-avatar-btn"
                    onClick={() => setShowUserMenu(v => !v)}
                    aria-expanded={showUserMenu}
                  >
                    <div className="nb-avatar">{user?.name?.charAt(0)?.toUpperCase() || 'U'}</div>
                    <span className="nb-avatar-name">{user?.name}</span>
                    <span className="nb-chevron">▼</span>
                  </button>

                  <AnimatePresence>
                    {showUserMenu && (
                      <motion.div className="nb-dropdown"
                        initial={{ opacity:0, y:-8, scale:0.97 }}
                        animate={{ opacity:1, y:0, scale:1 }}
                        exit={{ opacity:0, y:-8, scale:0.97 }}
                        transition={{ duration:0.18, ease:'easeOut' }}>

                        {/* header */}
                        <div className="nb-dd-header">
                          <div className="nb-dd-name">{user?.name}</div>
                          <div className="nb-dd-email">{user?.email}</div>
                          <div className="nb-dd-tier">
                            {user?.subscriptionTier === 'premium' ? '⭐ Premium Member' : '🩺 Free Plan'}
                          </div>
                        </div>

                        {/* items */}
                        <Link to="/dashboard" className="nb-dd-item" onClick={() => setShowUserMenu(false)}>
                          <span className="nb-dd-icon" style={{ background:'rgba(2,132,199,0.1)' }}>
                            <User size={15} color="#0284c7" />
                          </span>
                          Dashboard
                        </Link>
                        <Link to="/settings" className="nb-dd-item" onClick={() => setShowUserMenu(false)}>
                          <span className="nb-dd-icon" style={{ background:'rgba(16,185,129,0.1)' }}>
                            <Settings size={15} color="#059669" />
                          </span>
                          Settings
                        </Link>

                        <div className="nb-dd-divider" />

                        <button className="nb-dd-item danger" onClick={handleLogout}>
                          <span className="nb-dd-icon" style={{ background:'rgba(220,38,38,0.08)' }}>
                            <LogOut size={15} color="#dc2626" />
                          </span>
                          Logout
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )}

              {/* Mobile hamburger */}
              <button className="nb-ham" style={{ display:'none' }} onClick={() => setIsOpen(v => !v)}
                aria-label="Toggle menu" id="nb-ham-btn">
                {isOpen ? <X size={22} /> : <Menu size={22} />}
              </button>
            </div>
          </div>
        </div>

        {/* ── Mobile menu ── */}
        <AnimatePresence>
          {isOpen && (
            <motion.div className="nb-mobile"
              initial={{ opacity:0, height:0 }} animate={{ opacity:1, height:'auto' }}
              exit={{ opacity:0, height:0 }} transition={{ duration:0.22 }}>

              {navLinks.map(l => (
                <Link key={l.to} to={l.to} className="nb-m-link" onClick={() => setIsOpen(false)}>
                  {l.label}
                </Link>
              ))}

              <div className="nb-m-divider" />

              {!isAuthenticated ? (
                <>
                  <Link to="/login" className="nb-m-link" onClick={() => setIsOpen(false)}>Sign In</Link>
                  <Link to="/register" onClick={() => setIsOpen(false)}
                    style={{ display:'block', margin:'8px 0 0', padding:'13px 16px', borderRadius:12, textAlign:'center', fontWeight:700, fontSize:15, color:'#fff', background:'linear-gradient(135deg,#0284c7,#10b981)', textDecoration:'none', boxShadow:'0 3px 14px rgba(2,132,199,0.35)' }}>
                    Get Started →
                  </Link>
                </>
              ) : (
                <>
                  {isAuthenticated && (
                    <div style={{ display:'flex', alignItems:'center', gap:10, padding:'10px 16px', background:'rgba(224,242,254,0.5)', borderRadius:12, marginBottom:8 }}>
                      <div className="nb-avatar" style={{ animation:'none' }}>{user?.name?.charAt(0)?.toUpperCase() || 'U'}</div>
                      <div>
                        <div style={{ fontWeight:700, fontSize:14, color:'#0c2a3a' }}>{user?.name}</div>
                        <div style={{ fontSize:11, color:'#64748b' }}>{user?.subscriptionTier === 'premium' ? '⭐ Premium' : '🩺 Free Plan'}</div>
                      </div>
                    </div>
                  )}
                  <Link to="/dashboard" className="nb-m-link" onClick={() => setIsOpen(false)}><User size={16} /> Dashboard</Link>
                  <Link to="/settings"  className="nb-m-link" onClick={() => setIsOpen(false)}><Settings size={16} /> Settings</Link>
                  <button onClick={handleLogout}
                    style={{ display:'flex', alignItems:'center', gap:10, width:'100%', padding:'12px 16px', borderRadius:12, border:'none', background:'rgba(220,38,38,0.06)', color:'#dc2626', fontWeight:600, fontSize:15, cursor:'pointer', marginTop:4 }}>
                    <LogOut size={16} /> Logout
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* make hamburger visible on mobile via inline media query workaround */}
        <style>{`@media(max-width:768px){ #nb-ham-btn{display:flex!important;} .nb-links{display:none!important;} }`}</style>
      </nav>
    </>
  );
};

export default Navbar;