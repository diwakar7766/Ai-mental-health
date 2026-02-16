import React, { useState, useRef, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Phone, PhoneOff, Mic, MicOff, Video, VideoOff, Settings } from 'lucide-react';
import SimplePeer from 'simple-peer';
import io from 'socket.io-client';

const VideoCall = ({ sessionId, recipientName, callType = 'video' }) => {
    const [isCallActive, setIsCallActive] = useState(false);
    const [isMuted, setIsMuted] = useState(false);
    const [isVideoEnabled, setIsVideoEnabled] = useState(callType === 'video');
    const [duration, setDuration] = useState(0);
    const [quality, setQuality] = useState('analyzing...');

    const videoRef = useRef(null);
    const remoteVideoRef = useRef(null);
    const socketRef = useRef(null);
    const peerConnection = useRef(null);
    const timerRef = useRef(null);
    const localStreamRef = useRef(null);

    useEffect(() => {
        // Initialize Socket.io connection
        socketRef.current = io('http://localhost:5000');

        // Start timer when call is active
        if (isCallActive) {
            timerRef.current = setInterval(() => {
                setDuration(prev => prev + 1);
            }, 1000);
        }

        return () => {
            if (timerRef.current) clearInterval(timerRef.current);
            if (socketRef.current) socketRef.current.disconnect();
        };
    }, [isCallActive]);

    // Initialize media stream
    useEffect(() => {
        const initializeMedia = async () => {
            try {
                const constraints = {
                    audio: true,
                    video: isVideoEnabled ? { width: 1280, height: 720 } : false
                };

                const stream = await navigator.mediaDevices.getUserMedia(constraints);
                localStreamRef.current = stream;

                if (videoRef.current) {
                    videoRef.current.srcObject = stream;
                }

                // Setup WebRTC peer connection
                setupPeerConnection(stream);
            } catch (err) {
                console.error('Error accessing media:', err);
                alert('Unable to access camera/microphone. Please check permissions.');
            }
        };

        initializeMedia();

        return () => {
            if (localStreamRef.current) {
                localStreamRef.current.getTracks().forEach(track => track.stop());
            }
        };
    }, [isVideoEnabled]);

    const setupPeerConnection = (localStream) => {
        const peer = new SimplePeer({
            initiator: true,
            trickIce: false,
            stream: localStream,
            config: {
                iceServers: [
                    { urls: 'stun:stun.l.google.com:19302' },
                    { urls: 'stun:stun1.l.google.com:19302' }
                ]
            }
        });

        peer.on('signal', (data) => {
            socketRef.current?.emit('webrtc:offer', {
                targetSocketId: recipientName,
                offer: data
            });
        });

        peer.on('stream', (remoteStream) => {
            if (remoteVideoRef.current) {
                remoteVideoRef.current.srcObject = remoteStream;
            }
        });

        peer.on('error', (err) => {
            console.error('WebRTC error:', err);
        });

        peerConnection.current = peer;
    };

    // Handle receiving WebRTC answer
    useEffect(() => {
        if (!socketRef.current) return;

        socketRef.current.on('webrtc:answer', (data) => {
            peerConnection.current?.signal(data.answer);
        });

        socketRef.current.on('webrtc:ice-candidate', (data) => {
            peerConnection.current?.addIceCandidate(data.candidate);
        });

        return () => {
            socketRef.current?.off('webrtc:answer');
            socketRef.current?.off('webrtc:ice-candidate');
        };
    }, []);

    const handleEndCall = () => {
        peerConnection.current?.destroy();
        localStreamRef.current?.getTracks().forEach(track => track.stop());
        setIsCallActive(false);

        // Send end call event
        socketRef.current?.emit('call:end', {
            sessionId,
            durationSeconds: duration
        });
    };

    const formatDuration = (seconds) => {
        const hours = Math.floor(seconds / 3600);
        const minutes = Math.floor((seconds % 3600) / 60);
        const secs = seconds % 60;
        return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
    };

    return (
        <div className="min-h-screen bg-black flex items-center justify-center p-4">
            <div className="w-full max-w-5xl">
                {/* Main Video Container */}
                <div className="relative bg-gray-900 rounded-2xl overflow-hidden" style={{ aspectRatio: '16/9' }}>
                    {/* Remote Video */}
                    <video
                        ref={remoteVideoRef}
                        autoPlay
                        playsInline
                        className="w-full h-full object-cover"
                    />

                    {/* Local Video (Picture-in-Picture) */}
                    <div className="absolute bottom-4 right-4 w-32 h-24 bg-gray-800 rounded-lg border-2 border-white overflow-hidden shadow-lg">
                        <video
                            ref={videoRef}
                            autoPlay
                            playsInline
                            muted
                            className="w-full h-full object-cover"
                        />
                        {!isVideoEnabled && (
                            <div className="absolute inset-0 bg-gray-900 flex items-center justify-center">
                                <VideoOff className="w-8 h-8 text-white" />
                            </div>
                        )}
                    </div>

                    {/* Call Info Overlay */}
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="absolute top-4 left-4 right-4 flex items-center justify-between"
                    >
                        <div className="bg-black/50 text-white px-4 py-2 rounded-lg backdrop-blur">
                            <p className="font-semibold">{recipientName}</p>
                            <p className="text-sm text-gray-300">{isCallActive ? 'Connected' : 'Calling...'}</p>
                        </div>

                        <div className="bg-black/50 text-white px-4 py-2 rounded-lg backdrop-blur">
                            <div className="text-center">
                                <p className="text-xl font-mono font-bold">{formatDuration(duration)}</p>
                                <p className="text-xs text-gray-300">Quality: {quality}</p>
                            </div>
                        </div>
                    </motion.div>
                </div>

                {/* Control Bar */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-center justify-center gap-6 mt-8"
                >
                    {/* Microphone Toggle */}
                    <button
                        onClick={() => {
                            setIsMuted(!isMuted);
                            if (localStreamRef.current) {
                                localStreamRef.current.getAudioTracks().forEach(track => {
                                    track.enabled = isMuted;
                                });
                            }
                        }}
                        className={`p-4 rounded-full transition-all ${
                            isMuted
                                ? 'bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/50'
                                : 'bg-gray-700 hover:bg-gray-600 shadow-lg shadow-gray-700/50'
                        }`}
                        title={isMuted ? 'Unmute' : 'Mute'}
                    >
                        {isMuted ? <MicOff className="w-6 h-6 text-white" /> : <Mic className="w-6 h-6 text-white" />}
                    </button>

                    {/* Video Toggle */}
                    {callType === 'video' && (
                        <button
                            onClick={() => setIsVideoEnabled(!isVideoEnabled)}
                            className={`p-4 rounded-full transition-all ${
                                !isVideoEnabled
                                    ? 'bg-red-500 hover:bg-red-600 shadow-lg shadow-red-500/50'
                                    : 'bg-gray-700 hover:bg-gray-600 shadow-lg shadow-gray-700/50'
                            }`}
                            title={isVideoEnabled ? 'Disable video' : 'Enable video'}
                        >
                            {isVideoEnabled ? <Video className="w-6 h-6 text-white" /> : <VideoOff className="w-6 h-6 text-white" />}
                        </button>
                    )}

                    {/* Settings */}
                    <button
                        className="p-4 rounded-full bg-gray-700 hover:bg-gray-600 transition-all shadow-lg shadow-gray-700/50"
                        title="Settings"
                    >
                        <Settings className="w-6 h-6 text-white" />
                    </button>

                    {/* End Call */}
                    <button
                        onClick={handleEndCall}
                        className="p-4 rounded-full bg-red-500 hover:bg-red-600 transition-all shadow-lg shadow-red-500/50"
                        title="End call"
                    >
                        <PhoneOff className="w-7 h-7 text-white" />
                    </button>

                    {/* Start Call (if not active) */}
                    {!isCallActive && (
                        <button
                            onClick={() => setIsCallActive(true)}
                            className="p-4 rounded-full bg-green-500 hover:bg-green-600 transition-all shadow-lg shadow-green-500/50"
                            title="Answer call"
                        >
                            <Phone className="w-7 h-7 text-white" />
                        </button>
                    )}
                </motion.div>
            </div>
        </div>
    );
};

export default VideoCall;
