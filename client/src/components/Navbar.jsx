import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Menu, X, Brain, LogOut, Settings, User } from 'lucide-react';
import { motion } from 'framer-motion';
import useAuthStore from '../store/authStore';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [showUserMenu, setShowUserMenu] = useState(false);
    const { user, isAuthenticated, logout } = useAuthStore();
    const navigate = useNavigate();

    const handleLogout = () => {
        logout();
        navigate('/');
        setShowUserMenu(false);
    };

    return (
        <nav className="bg-white/80 backdrop-blur-md sticky top-0 z-50 shadow-sm border-b border-gray-200">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="p-2 bg-gradient-to-br from-blue-500 to-teal-400 rounded-lg group-hover:shadow-lg transition-shadow">
                            <Brain className="w-6 h-6 text-white" />
                        </div>
                        <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                            MindfulAI
                        </span>
                    </Link>

                    {/* Desktop Menu */}
                    <div className="hidden md:flex items-center space-x-8 justify-end flex-1">
                        <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Home</Link>
                        <Link to="/pricing" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Pricing</Link>
                        <Link to="/features" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Features</Link>
                        <Link to="/about" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">About</Link>

                        {!isAuthenticated ? (
                            <>
                                <Link to="/login" className="px-4 py-2 text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition-colors">
                                    Login
                                </Link>
                                <Link to="/register" className="px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all font-medium">
                                    Get Started
                                </Link>
                            </>
                        ) : (
                            {/* Logo */}
                            <Link to="/" className="flex items-center gap-2 group">
                                <div className="p-2 bg-gradient-to-br from-blue-500 to-teal-400 rounded-lg group-hover:shadow-lg transition-shadow">
                                    <Brain className="w-6 h-6 text-white" />
                                </div>
                                <span className="text-lg font-bold bg-gradient-to-r from-blue-600 to-teal-500 bg-clip-text text-transparent">
                                    MindfulAI
                                </span>
                            </Link>

                            {/* Desktop Menu - moved all sections to right */}
                            <div className="hidden md:flex items-center flex-1 justify-end space-x-8">
                                <Link to="/about" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">About</Link>
                                <Link to="/" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Home</Link>
                                <Link to="/features" className="text-gray-600 hover:text-blue-600 font-medium transition-colors">Features</Link>
                                {/* User Account Section */}
                                {!isAuthenticated ? (
                                    <>
                                        <Link to="/login" className="px-4 py-2 text-blue-600 font-medium hover:bg-blue-50 rounded-lg transition-colors">
                                            Login
                                        </Link>
                                        <Link to="/register" className="px-4 py-3 bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all font-medium">
                                            Get Started
                                        </Link>
                                    </>
                                ) : (
                                    <div className="relative">
                                        <button 
                                            onClick={() => setShowUserMenu(!showUserMenu)}
                                            className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition-colors"
                                        >
                                            <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-teal-400 rounded-full flex items-center justify-center text-white font-bold">
                                                {user?.name?.charAt(0) || 'U'}
                                            </div>
                                            <span className="text-sm font-medium text-gray-700">{user?.name}</span>
                                        </button>
                                        {showUserMenu && (
                                            <motion.div
                                                initial={{ opacity: 0, y: -10 }}
                                                animate={{ opacity: 1, y: 0 }}
                                                exit={{ opacity: 0, y: -10 }}
                                                className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-xl border border-gray-200 overflow-hidden"
                                            >
                                                <div className="px-4 py-3 border-b border-gray-100">
                                                    <p className="text-sm font-semibold text-gray-900">{user?.name}</p>
                                                    <p className="text-xs text-gray-500">{user?.email}</p>
                                                    <p className="text-xs text-blue-600 font-medium mt-1 capitalize">
                                                        {user?.subscriptionTier === 'premium' ? '⭐ Premium Member' : 'Free Plan'}
                                                    </p>
                                                </div>
                                                <Link 
                                                    to="/dashboard"
                                                    className="flex items-center gap-2 w-full px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                                                    onClick={() => setShowUserMenu(false)}
                                                >
                                                    <User className="w-4 h-4" /> Dashboard
                                                </Link>
                                                <Link 
                                                    to="/settings"
                                                    className="flex items-center gap-2 w-full px-4 py-2 text-gray-700 hover:bg-gray-100 transition-colors"
                                                    onClick={() => setShowUserMenu(false)}
                                                >
                                                    <Settings className="w-4 h-4" /> Settings
                                                </Link>
                                                <button 
                                                    onClick={handleLogout}
                                                    className="flex items-center gap-2 w-full px-4 py-2 text-red-600 hover:bg-red-50 transition-colors"
                                                >
                                                    <LogOut className="w-4 h-4" /> Logout
                                                </button>
                                            </motion.div>
                                        )}
                                    </div>
                                )}
                            </div>
                        
                        {!isAuthenticated ? (
                            <>
                                <Link to="/login" className="block px-3 py-2 text-blue-600 font-medium mt-4" onClick={() => setIsOpen(false)}>Login</Link>
                                <Link to="/register" className="block px-3 py-2 bg-blue-500 text-white rounded-md font-medium" onClick={() => setIsOpen(false)}>Sign Up</Link>
                            </>
                        ) : (
                            <>
                                <Link to="/dashboard" className="block px-3 py-2 text-gray-600 hover:bg-blue-50 rounded-md font-medium" onClick={() => setIsOpen(false)}>Dashboard</Link>
                                <Link to="/settings" className="block px-3 py-2 text-gray-600 hover:bg-blue-50 rounded-md font-medium" onClick={() => setIsOpen(false)}>Settings</Link>
                                <button onClick={handleLogout} className="block w-full text-left px-3 py-2 text-red-600 hover:bg-red-50 rounded-md font-medium">Logout</button>
                            </>
                        )}


                    </div>
                </motion.div>
            )}
        </nav>
    );
};

export default Navbar;
