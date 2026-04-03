import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Phone, PhoneOff, Mic, MicOff, Video, VideoOff,
  Settings, MessageSquare, Send, X, Maximize2,
  Minimize2, Users, Clock, Shield, Heart,
  ChevronDown, Paperclip, Smile
} from 'lucide-react';
import SimplePeer from 'simple-peer';
import io from 'socket.io-client';

/* ── sample chat messages for demo ── */
const INITIAL_MSGS = [
  { id: 1, from: 'doctor', name: 'Dr. Priya Sharma', text: 'Hello! I can see you clearly. How are you feeling today?', time: '10:02 AM' },
  { id: 2, from: 'patient', name: 'You', text: "Hi Doctor! I'm feeling a bit anxious but glad we connected.", time: '10:02 AM' },
  { id: 3, from: 'doctor', name: 'Dr. Priya Sharma', text: "That's completely normal. Let's start with some deep breathing before we discuss further.", time: '10:03 AM' },
];

const QUICK_REPLIES = [
  "I understand",
  "Can you repeat that?",
  "I have a question",
  "Thank you doctor",
  "I'm feeling better",
];

/* ── format duration ── */
const fmt = (s) => `${String(Math.floor(s / 3600)).padStart(2, '0')}:${String(Math.floor((s % 3600) / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

/* ── pulse dot ── */
function PulseDot({ color = '#10b981' }) {
  return (
    <span style={{ width: 8, height: 8, borderRadius: '50%', background: color, display: 'inline-block', boxShadow: `0 0 0 0 ${color}`, animation: 'livePulse 2s ease-in-out infinite', flexShrink: 0 }} />
  );
}

/* ══════════════════════════════════════════
   MAIN COMPONENT
══════════════════════════════════════════ */
const VideoCall = ({ sessionId = 'demo-session', recipientName = 'Dr. Priya Sharma', callType = 'video' }) => {
  const [isCallActive, setIsCallActive]     = useState(true);
  const [isMuted, setIsMuted]               = useState(false);
  const [isVideoOn, setIsVideoOn]           = useState(callType === 'video');
  const [duration, setDuration]             = useState(0);
  const [quality, setQuality]               = useState('HD');
  const [chatOpen, setChatOpen]             = useState(true);
  const [messages, setMessages]             = useState(INITIAL_MSGS);
  const [inputMsg, setInputMsg]             = useState('');
  const [inputFocused, setInputFocused]     = useState(false);
  const [isFullscreen, setIsFullscreen]     = useState(false);
  const [showQuickReplies, setShowQuickReplies] = useState(false);
  const [showSettings, setShowSettings]     = useState(false);
  const [callEnded, setCallEnded]           = useState(false);
  const [doctorStatus, setDoctorStatus]     = useState('connected');
  const [unread, setUnread]                 = useState(0);

  const videoRef       = useRef(null);
  const remoteVideoRef = useRef(null);
  const socketRef      = useRef(null);
  const peerRef        = useRef(null);
  const timerRef       = useRef(null);
  const streamRef      = useRef(null);
  const chatEndRef     = useRef(null);
  const inputRef       = useRef(null);

  /* timer */
  useEffect(() => {
    if (!isCallActive) return;
    timerRef.current = setInterval(() => setDuration(d => d + 1), 1000);
    return () => clearInterval(timerRef.current);
  }, [isCallActive]);

  /* socket + media init */
  useEffect(() => {
    socketRef.current = io('http://localhost:5000');
    initMedia();
    return () => {
      clearInterval(timerRef.current);
      socketRef.current?.disconnect();
      streamRef.current?.getTracks().forEach(t => t.stop());
    };
  }, []);

  /* scroll chat to bottom */
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    if (!chatOpen && messages.length > INITIAL_MSGS.length) setUnread(u => u + 1);
  }, [messages]);

  useEffect(() => { if (chatOpen) setUnread(0); }, [chatOpen]);

  const initMedia = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        audio: true,
        video: isVideoOn ? { width: 1280, height: 720 } : false,
      });
      streamRef.current = stream;
      if (videoRef.current) videoRef.current.srcObject = stream;
    } catch (err) {
      console.error('Media error:', err);
    }
  };

  const toggleMute = () => {
    streamRef.current?.getAudioTracks().forEach(t => { t.enabled = isMuted; });
    setIsMuted(m => !m);
  };

  const toggleVideo = () => {
    streamRef.current?.getVideoTracks().forEach(t => { t.enabled = !isVideoOn; });
    setIsVideoOn(v => !v);
  };

  const handleEndCall = () => {
    clearInterval(timerRef.current);
    streamRef.current?.getTracks().forEach(t => t.stop());
    peerRef.current?.destroy();
    socketRef.current?.emit('call:end', { sessionId, durationSeconds: duration });
    setIsCallActive(false);
    setCallEnded(true);
  };

  const sendMessage = () => {
    const txt = inputMsg.trim();
    if (!txt) return;
    setMessages(m => [...m, { id: Date.now(), from: 'patient', name: 'You', text: txt, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setInputMsg('');
    socketRef.current?.emit('chat:message', { sessionId, message: txt });
  };

  const sendQuick = (txt) => {
    setMessages(m => [...m, { id: Date.now(), from: 'patient', name: 'You', text: txt, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setShowQuickReplies(false);
    socketRef.current?.emit('chat:message', { sessionId, message: txt });
  };

  /* ── END SCREEN ── */
  if (callEnded) {
    return (
      <div style={{ minHeight: '100vh', background: 'linear-gradient(160deg,#f0f9ff 0%,#e0f2fe 40%,#f0fdf4 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontFamily: "'DM Sans',sans-serif" }}>
        <style>{styles}</style>
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.5 }}
          style={{ background: 'rgba(255,255,255,0.85)', border: '1px solid rgba(14,165,233,0.15)', borderRadius: 28, backdropFilter: 'blur(24px)', boxShadow: '0 24px 64px rgba(14,165,233,0.12)', padding: '48px 44px', textAlign: 'center', maxWidth: 440 }}>
          <div style={{ width: 72, height: 72, borderRadius: '50%', background: 'linear-gradient(135deg,#0284c7,#10b981)', display: 'flex', alignItems: 'center', justifyContent: 'center', margin: '0 auto 20px', boxShadow: '0 8px 28px rgba(2,132,199,0.35)' }}>
            <PhoneOff size={28} color="#fff" />
          </div>
          <h2 style={{ fontFamily: "'Fraunces',serif", fontSize: 26, fontWeight: 700, color: '#0c2a3a', marginBottom: 8 }}>Session Ended</h2>
          <p style={{ color: '#64748b', fontSize: 15, marginBottom: 24, lineHeight: 1.65 }}>Your consultation with <strong style={{ color: '#0284c7' }}>{recipientName}</strong> has ended.</p>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 12, marginBottom: 28 }}>
            {[['🕐', 'Duration', fmt(duration)], ['💬', 'Messages', messages.length], ['❤️', 'Session', 'Complete']].map(([e, l, v]) => (
              <div key={l} style={{ padding: '14px 8px', borderRadius: 14, background: 'rgba(14,165,233,0.06)', border: '1px solid rgba(14,165,233,0.12)' }}>
                <div style={{ fontSize: 22, marginBottom: 4 }}>{e}</div>
                <div style={{ fontFamily: "'Fraunces',serif", fontSize: 18, fontWeight: 700, color: '#0c2a3a' }}>{v}</div>
                <div style={{ fontSize: 11, color: '#94a3b8', fontWeight: 600 }}>{l}</div>
              </div>
            ))}
          </div>
          <div style={{ display: 'flex', gap: 10 }}>
            <button onClick={() => window.location.reload()}
              style={{ flex: 1, padding: '13px', borderRadius: 13, background: 'linear-gradient(135deg,#0284c7,#0ea5e9)', color: '#fff', fontWeight: 700, fontSize: 15, border: 'none', cursor: 'pointer', fontFamily: "'DM Sans',sans-serif", boxShadow: '0 4px 16px rgba(2,132,199,0.35)' }}>
              New Session
            </button>
            <button onClick={() => window.history.back()}
              style={{ flex: 1, padding: '13px', borderRadius: 13, background: 'rgba(255,255,255,0.8)', color: '#64748b', fontWeight: 600, fontSize: 15, border: '1.5px solid rgba(14,165,233,0.2)', cursor: 'pointer', fontFamily: "'DM Sans',sans-serif" }}>
              Go Back
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div style={{ minHeight: '100vh', background: '#050e1a', display: 'flex', flexDirection: 'column', fontFamily: "'DM Sans',sans-serif", overflow: 'hidden', position: 'relative' }}>
      <style>{styles}</style>

      {/* ── TOP NAV ── */}
      <div style={{ height: 60, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px', background: 'rgba(6,18,32,0.95)', borderBottom: '1px solid rgba(14,165,233,0.1)', backdropFilter: 'blur(16px)', zIndex: 50, flexShrink: 0 }}>
        {/* brand */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 32, height: 32, borderRadius: 10, background: 'linear-gradient(135deg,#0284c7,#10b981)', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 3px 10px rgba(2,132,199,0.4)' }}>
            <Heart size={16} color="#fff" strokeWidth={2.5} />
          </div>
          <span style={{ fontFamily: "'Fraunces',serif", fontSize: 16, fontWeight: 700, background: 'linear-gradient(135deg,#7dd3fc,#6ee7b7)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent', backgroundClip: 'text' }}>MindfulAI</span>
          <span style={{ fontSize: 11, color: '#475569', fontWeight: 500, marginLeft: 4 }}>/ Consultation</span>
        </div>

        {/* center — doctor info */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 10, background: 'linear-gradient(135deg,#0284c7,#0ea5e9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 16 }}>👩‍⚕️</div>
          <div>
            <div style={{ fontSize: 13, fontWeight: 700, color: '#f0f9ff' }}>{recipientName}</div>
            <div style={{ fontSize: 11, display: 'flex', alignItems: 'center', gap: 5, color: '#4ade80' }}>
              <PulseDot color="#4ade80" /> {doctorStatus === 'connected' ? 'Connected · Secure' : 'Connecting…'}
            </div>
          </div>
        </div>

        {/* right — timer + badges */}
        <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, padding: '6px 12px', borderRadius: 9, background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.08)' }}>
            <Clock size={13} color="#94a3b8" />
            <span style={{ fontFamily: "'Fraunces',serif", fontSize: 14, fontWeight: 700, color: '#f0f9ff', fontVariantNumeric: 'tabular-nums' }}>{fmt(duration)}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 5, padding: '5px 11px', borderRadius: 9, background: 'rgba(16,185,129,0.12)', border: '1px solid rgba(16,185,129,0.25)', fontSize: 11, fontWeight: 700, color: '#4ade80' }}>
            <Shield size={11} /> E2E Encrypted
          </div>
          <div style={{ fontSize: 11, fontWeight: 700, color: '#38bdf8', padding: '5px 10px', borderRadius: 9, background: 'rgba(14,165,233,0.12)', border: '1px solid rgba(14,165,233,0.2)' }}>
            {quality}
          </div>
        </div>
      </div>

      {/* ── MAIN BODY ── */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

        {/* ── VIDEO AREA ── */}
        <div style={{ flex: 1, position: 'relative', background: '#050e1a', overflow: 'hidden' }}>

          {/* remote video */}
          <video ref={remoteVideoRef} autoPlay playsInline
            style={{ width: '100%', height: '100%', objectFit: 'cover', opacity: isCallActive ? 1 : 0.3 }} />

          {/* placeholder when no video */}
          {!isCallActive && (
            <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16 }}>
              <div style={{ width: 80, height: 80, borderRadius: '50%', background: 'linear-gradient(135deg,#0284c7,#10b981)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 36, boxShadow: '0 0 40px rgba(14,165,233,0.4)', animation: 'callPulse 2s ease-in-out infinite' }}>👩‍⚕️</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: '#f0f9ff', fontFamily: "'Fraunces',serif" }}>{recipientName}</div>
              <div style={{ fontSize: 13, color: '#38bdf8', display: 'flex', alignItems: 'center', gap: 6 }}>
                <PulseDot color="#38bdf8" />Calling…
              </div>
            </div>
          )}

          {/* scan lines overlay */}
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'linear-gradient(transparent 50%,rgba(0,0,0,0.04) 50%)', backgroundSize: '100% 3px', pointerEvents: 'none', opacity: 0.3 }} />

          {/* vignette */}
          <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at center,transparent 50%,rgba(5,14,26,0.6) 100%)', pointerEvents: 'none' }} />

          {/* ── LOCAL PIP ── */}
          <motion.div drag dragConstraints={{ top: 0, left: 0, right: 0, bottom: 0 }}
            style={{ position: 'absolute', bottom: 24, right: 24, width: 160, height: 112, borderRadius: 16, overflow: 'hidden', border: '2px solid rgba(14,165,233,0.4)', boxShadow: '0 8px 32px rgba(0,0,0,0.5), 0 0 0 1px rgba(14,165,233,0.2)', cursor: 'grab', zIndex: 20 }}>
            <video ref={videoRef} autoPlay playsInline muted style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
            {!isVideoOn && (
              <div style={{ position: 'absolute', inset: 0, background: 'rgba(6,18,32,0.95)', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
                <VideoOff size={22} color="rgba(148,163,184,0.7)" />
                <span style={{ fontSize: 10, color: '#64748b', fontWeight: 600 }}>Camera Off</span>
              </div>
            )}
            <div style={{ position: 'absolute', bottom: 5, left: 7, fontSize: 10, fontWeight: 700, color: 'rgba(255,255,255,0.75)', background: 'rgba(0,0,0,0.5)', padding: '2px 6px', borderRadius: 5 }}>You</div>
          </motion.div>

          {/* ── CONTROL BAR ── */}
          <div style={{ position: 'absolute', bottom: 0, left: 0, right: 0, padding: '24px 32px 28px', background: 'linear-gradient(to top,rgba(5,14,26,0.95) 0%,transparent 100%)', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 12, zIndex: 20 }}>

            {/* mute */}
            <CtrlBtn active={!isMuted} onClick={toggleMute} label={isMuted ? 'Unmute' : 'Mute'} activeColor="#1e3a5f" inactiveColor="#dc2626"
              icon={isMuted ? <MicOff size={20} color="#fff" /> : <Mic size={20} color="#fff" />} />

            {/* video */}
            {callType === 'video' && (
              <CtrlBtn active={isVideoOn} onClick={toggleVideo} label={isVideoOn ? 'Disable Video' : 'Enable Video'} activeColor="#1e3a5f" inactiveColor="#dc2626"
                icon={isVideoOn ? <Video size={20} color="#fff" /> : <VideoOff size={20} color="#fff" />} />
            )}

            {/* chat toggle */}
            <CtrlBtn active={chatOpen} onClick={() => setChatOpen(v => !v)} label="Chat" activeColor="#0c3054" inactiveColor="#0c3054"
              badge={!chatOpen && unread > 0 ? unread : null}
              icon={<MessageSquare size={20} color={chatOpen ? '#38bdf8' : '#94a3b8'} />} />

            {/* settings */}
            <CtrlBtn active={false} onClick={() => setShowSettings(v => !v)} label="Settings" activeColor="#1e3a5f" inactiveColor="#1e3a5f"
              icon={<Settings size={20} color="#94a3b8" />} />

            {/* END CALL — big red */}
            <button onClick={handleEndCall}
              style={{ padding: '16px 32px', borderRadius: 50, background: 'linear-gradient(135deg,#dc2626,#ef4444)', border: 'none', cursor: 'pointer', boxShadow: '0 0 28px rgba(220,38,38,0.5)', display: 'flex', alignItems: 'center', gap: 8, transition: 'all 0.2s' }}
              onMouseEnter={e => e.currentTarget.style.transform = 'scale(1.06)'}
              onMouseLeave={e => e.currentTarget.style.transform = 'scale(1)'}>
              <PhoneOff size={22} color="#fff" />
              <span style={{ fontSize: 14, fontWeight: 700, color: '#fff', fontFamily: "'DM Sans',sans-serif" }}>End Call</span>
            </button>

            {/* answer (if not active) */}
            {!isCallActive && (
              <CtrlBtn active={false} onClick={() => setIsCallActive(true)} label="Answer" activeColor="#059669" inactiveColor="#059669"
                icon={<Phone size={22} color="#fff" />} big />
            )}
          </div>

          {/* quality badge floating */}
          <div style={{ position: 'absolute', top: 16, left: 16, display: 'flex', gap: 8, zIndex: 20 }}>
            {isMuted && (
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                style={{ padding: '5px 12px', borderRadius: 9, background: 'rgba(220,38,38,0.85)', fontSize: 12, fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: 5, backdropFilter: 'blur(8px)' }}>
                <MicOff size={12} /> Muted
              </motion.div>
            )}
            {!isVideoOn && (
              <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}
                style={{ padding: '5px 12px', borderRadius: 9, background: 'rgba(220,38,38,0.85)', fontSize: 12, fontWeight: 700, color: '#fff', display: 'flex', alignItems: 'center', gap: 5, backdropFilter: 'blur(8px)' }}>
                <VideoOff size={12} /> Camera Off
              </motion.div>
            )}
          </div>
        </div>

        {/* ── CHAT PANEL ── */}
        <AnimatePresence>
          {chatOpen && (
            <motion.div initial={{ width: 0, opacity: 0 }} animate={{ width: 340, opacity: 1 }} exit={{ width: 0, opacity: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              style={{ flexShrink: 0, background: 'rgba(6,18,32,0.97)', borderLeft: '1px solid rgba(14,165,233,0.12)', display: 'flex', flexDirection: 'column', overflow: 'hidden', backdropFilter: 'blur(16px)' }}>

              {/* chat header */}
              <div style={{ padding: '16px 18px', borderBottom: '1px solid rgba(14,165,233,0.1)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 9 }}>
                  <MessageSquare size={16} color="#38bdf8" />
                  <span style={{ fontSize: 14, fontWeight: 700, color: '#f0f9ff' }}>Session Chat</span>
                  <span style={{ fontSize: 11, color: '#38bdf8', fontWeight: 600, padding: '2px 7px', borderRadius: 6, background: 'rgba(14,165,233,0.15)', border: '1px solid rgba(14,165,233,0.25)' }}>{messages.length}</span>
                </div>
                <button onClick={() => setChatOpen(false)}
                  style={{ width: 28, height: 28, borderRadius: 8, background: 'rgba(255,255,255,0.06)', border: '1px solid rgba(255,255,255,0.08)', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer', color: '#64748b' }}>
                  <X size={14} />
                </button>
              </div>

              {/* doctor card */}
              <div style={{ margin: '12px 14px 4px', padding: '12px 14px', borderRadius: 14, background: 'linear-gradient(135deg,rgba(2,132,199,0.12),rgba(16,185,129,0.08))', border: '1px solid rgba(14,165,233,0.18)', display: 'flex', alignItems: 'center', gap: 10, flexShrink: 0 }}>
                <div style={{ width: 36, height: 36, borderRadius: 11, background: 'linear-gradient(135deg,#0284c7,#0ea5e9)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 18, flexShrink: 0 }}>👩‍⚕️</div>
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 12, fontWeight: 700, color: '#e2e8f0' }}>{recipientName}</div>
                  <div style={{ fontSize: 10, color: '#38bdf8', fontWeight: 600, display: 'flex', alignItems: 'center', gap: 4, marginTop: 1 }}>
                    <PulseDot color="#38bdf8" />Licensed Psychiatrist
                  </div>
                </div>
                <div style={{ padding: '3px 9px', borderRadius: 7, background: 'rgba(16,185,129,0.15)', border: '1px solid rgba(16,185,129,0.25)', fontSize: 10, fontWeight: 700, color: '#4ade80' }}>🔒 Secure</div>
              </div>

              {/* messages */}
              <div style={{ flex: 1, overflowY: 'auto', padding: '10px 14px', display: 'flex', flexDirection: 'column', gap: 10 }}>
                {/* date divider */}
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, margin: '4px 0' }}>
                  <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
                  <span style={{ fontSize: 10, color: '#475569', fontWeight: 600, whiteSpace: 'nowrap' }}>Today · Session Start</span>
                  <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.06)' }} />
                </div>

                <AnimatePresence initial={false}>
                  {messages.map((msg, i) => {
                    const isMe = msg.from === 'patient';
                    return (
                      <motion.div key={msg.id} initial={{ opacity: 0, y: 12, scale: 0.97 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.3 }}
                        style={{ display: 'flex', flexDirection: 'column', alignItems: isMe ? 'flex-end' : 'flex-start', gap: 3 }}>
                        {/* sender */}
                        <div style={{ fontSize: 10, color: '#475569', fontWeight: 600, paddingLeft: isMe ? 0 : 2, paddingRight: isMe ? 2 : 0 }}>{msg.name}</div>
                        {/* bubble */}
                        <div style={{ maxWidth: '82%', padding: '10px 14px', borderRadius: isMe ? '16px 16px 4px 16px' : '16px 16px 16px 4px', background: isMe ? 'linear-gradient(135deg,#0284c7,#0ea5e9)' : 'rgba(255,255,255,0.07)', border: isMe ? 'none' : '1px solid rgba(255,255,255,0.08)', fontSize: 13, color: isMe ? '#fff' : '#cbd5e1', lineHeight: 1.55, wordBreak: 'break-word', boxShadow: isMe ? '0 4px 14px rgba(2,132,199,0.3)' : 'none' }}>
                          {msg.text}
                        </div>
                        <div style={{ fontSize: 10, color: '#334155', fontWeight: 500 }}>{msg.time}</div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
                <div ref={chatEndRef} />
              </div>

              {/* quick replies */}
              <AnimatePresence>
                {showQuickReplies && (
                  <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}
                    style={{ padding: '8px 12px', borderTop: '1px solid rgba(14,165,233,0.08)', display: 'flex', gap: 6, flexWrap: 'wrap', flexShrink: 0, background: 'rgba(6,18,32,0.97)' }}>
                    {QUICK_REPLIES.map(r => (
                      <button key={r} onClick={() => sendQuick(r)}
                        style={{ padding: '5px 12px', borderRadius: 100, fontSize: 11, fontWeight: 600, background: 'rgba(14,165,233,0.1)', border: '1px solid rgba(14,165,233,0.2)', color: '#38bdf8', cursor: 'pointer', fontFamily: "'DM Sans',sans-serif", transition: 'all 0.15s', whiteSpace: 'nowrap' }}
                        onMouseEnter={e => { e.currentTarget.style.background = 'rgba(14,165,233,0.2)'; }}
                        onMouseLeave={e => { e.currentTarget.style.background = 'rgba(14,165,233,0.1)'; }}>
                        {r}
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>

              {/* input area */}
              <div style={{ padding: '12px 14px', borderTop: '1px solid rgba(14,165,233,0.1)', flexShrink: 0, background: 'rgba(6,18,32,0.98)' }}>
                {/* quick reply toggle */}
                <button onClick={() => setShowQuickReplies(v => !v)}
                  style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: 11, fontWeight: 600, color: '#475569', background: 'none', border: 'none', cursor: 'pointer', marginBottom: 8, padding: 0, fontFamily: "'DM Sans',sans-serif" }}>
                  <Smile size={12} />Quick Replies
                  <ChevronDown size={11} style={{ transform: showQuickReplies ? 'rotate(180deg)' : 'none', transition: 'transform 0.2s' }} />
                </button>

                <div style={{ display: 'flex', gap: 8, alignItems: 'flex-end' }}>
                  <div style={{ flex: 1, position: 'relative' }}>
                    <textarea ref={inputRef} value={inputMsg} onChange={e => setInputMsg(e.target.value)} placeholder="Type a message…" rows={2}
                      onFocus={() => setInputFocused(true)} onBlur={() => setInputFocused(false)}
                      onKeyDown={e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                      style={{ width: '100%', padding: '10px 12px', borderRadius: 13, fontSize: 13, resize: 'none', background: inputFocused ? 'rgba(255,255,255,0.1)' : 'rgba(255,255,255,0.06)', border: `1.5px solid ${inputFocused ? 'rgba(14,165,233,0.4)' : 'rgba(255,255,255,0.08)'}`, color: '#e2e8f0', outline: 'none', fontFamily: "'DM Sans',sans-serif", transition: 'all 0.2s', lineHeight: 1.5 }} />
                  </div>
                  <button onClick={sendMessage} disabled={!inputMsg.trim()}
                    style={{ width: 42, height: 42, borderRadius: 13, background: inputMsg.trim() ? 'linear-gradient(135deg,#0284c7,#0ea5e9)' : 'rgba(255,255,255,0.06)', border: 'none', cursor: inputMsg.trim() ? 'pointer' : 'default', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, boxShadow: inputMsg.trim() ? '0 3px 12px rgba(2,132,199,0.4)' : 'none', transition: 'all 0.2s' }}>
                    <Send size={16} color={inputMsg.trim() ? '#fff' : '#334155'} />
                  </button>
                </div>
                <div style={{ fontSize: 10, color: '#334155', marginTop: 6, textAlign: 'center' }}>↵ Enter to send · Shift+Enter for new line</div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* ── SETTINGS MODAL ── */}
      <AnimatePresence>
        {showSettings && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            style={{ position: 'fixed', inset: 0, background: 'rgba(5,14,26,0.7)', backdropFilter: 'blur(8px)', zIndex: 100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 20 }}
            onClick={e => { if (e.target === e.currentTarget) setShowSettings(false); }}>
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.95 }}
              style={{ background: 'rgba(10,22,40,0.98)', border: '1px solid rgba(14,165,233,0.2)', borderRadius: 24, padding: '28px 28px', width: '100%', maxWidth: 380, boxShadow: '0 24px 64px rgba(0,0,0,0.6)' }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
                <div style={{ fontFamily: "'Fraunces',serif", fontSize: 18, fontWeight: 700, color: '#f0f9ff' }}>Call Settings</div>
                <button onClick={() => setShowSettings(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#64748b' }}><X size={18} /></button>
              </div>
              {[['🎤', 'Microphone', 'Default Mic', '#0284c7'], ['📷', 'Camera', 'HD Webcam', '#059669'], ['🔊', 'Speaker', 'Default Output', '#7c3aed'], ['🔒', 'Encryption', 'End-to-End', '#d97706']].map(([em, label, val, c]) => (
                <div key={label} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '12px 14px', borderRadius: 13, background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)', marginBottom: 8 }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                    <span style={{ fontSize: 18 }}>{em}</span>
                    <div>
                      <div style={{ fontSize: 13, fontWeight: 600, color: '#e2e8f0' }}>{label}</div>
                      <div style={{ fontSize: 11, color: '#475569' }}>{val}</div>
                    </div>
                  </div>
                  <div style={{ width: 10, height: 10, borderRadius: '50%', background: c, boxShadow: `0 0 6px ${c}` }} />
                </div>
              ))}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* ── control button helper ── */
function CtrlBtn({ icon, onClick, label, activeColor, inactiveColor, active, badge, big }) {
  const [hov, setHov] = useState(false);
  return (
    <div style={{ position: 'relative', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 5 }}>
      <button onClick={onClick}
        onMouseEnter={() => setHov(true)} onMouseLeave={() => setHov(false)}
        style={{ width: big ? 56 : 48, height: big ? 56 : 48, borderRadius: '50%', background: hov ? (active ? '#0f4c8a' : `${inactiveColor}dd`) : (active ? activeColor : inactiveColor), border: active ? '1.5px solid rgba(14,165,233,0.3)' : '1.5px solid rgba(255,255,255,0.08)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', transition: 'all 0.2s', boxShadow: hov ? '0 0 16px rgba(14,165,233,0.3)' : 'none', position: 'relative' }}>
        {icon}
        {badge > 0 && (
          <div style={{ position: 'absolute', top: -3, right: -3, width: 18, height: 18, borderRadius: '50%', background: '#ef4444', border: '2px solid #050e1a', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: 10, fontWeight: 700, color: '#fff' }}>{badge}</div>
        )}
      </button>
      <span style={{ fontSize: 10, color: '#475569', fontWeight: 600, whiteSpace: 'nowrap' }}>{label}</span>
    </div>
  );
}

/* ── shared CSS ── */
const styles = `
  @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&family=Fraunces:wght@700&display=swap');
  *{box-sizing:border-box;}
  @keyframes livePulse{0%,100%{box-shadow:0 0 0 0 rgba(74,222,128,0.5)}70%{box-shadow:0 0 0 6px rgba(74,222,128,0)}}
  @keyframes callPulse{0%,100%{box-shadow:0 0 40px rgba(14,165,233,0.4)}50%{box-shadow:0 0 60px rgba(14,165,233,0.7)}}
  ::-webkit-scrollbar{width:3px}::-webkit-scrollbar-track{background:transparent}::-webkit-scrollbar-thumb{background:rgba(14,165,233,0.25);border-radius:3px}
`;

export default VideoCall;