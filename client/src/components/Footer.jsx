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
        { icon: Facebook, label: 'Facebook', href: '#' },
        { icon: Twitter, label: 'Twitter', href: '#' },
        { icon: Linkedin, label: 'LinkedIn', href: '#' },
        { icon: Github, label: 'GitHub', href: '#' },
    ];

    const containerVariants = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: { staggerChildren: 0.1, delayChildren: 0.2 },
        },
    };

    const itemVariants = {
        hidden: { opacity: 0, y: 10 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
    };

    return (
        <footer className="bg-gray-900 text-gray-300 mt-20 border-t border-gray-800">
            {/* Main Footer Content */}
            <div className="max-w-7xl mx-auto px-4 py-16">
                <motion.div
                    variants={containerVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, margin: '-100px' }}
                    className="grid md:grid-cols-4 gap-12 mb-12"
                >
                    {/* Brand Section */}
                    <motion.div variants={itemVariants} className="space-y-4">
                        <Link to="/" className="flex items-center gap-2 w-fit">
                            <Brain className="w-8 h-8 text-blue-400" />
                            <span className="text-lg font-bold bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
                                MindfulAI
                            </span>
                        </Link>
                        <p className="text-sm text-gray-400 leading-relaxed">
                            Your personal mental health companion powered by AI. Accessible support whenever you need it.
                        </p>
                        <div className="flex gap-3">
                            {social.map((item, idx) => (
                                <motion.a
                                    key={idx}
                                    href={item.href}
                                    whileHover={{ scale: 1.1 }}
                                    whileTap={{ scale: 0.95 }}
                                    className="w-10 h-10 rounded-full bg-gray-800 flex items-center justify-center text-gray-400 hover:text-blue-400 hover:bg-gray-700 transition-colors"
                                    aria-label={item.label}
                                >
                                    <item.icon className="w-5 h-5" />
                                </motion.a>
                            ))}
                        </div>
                    </motion.div>

                    {/* Quick Links */}
                    <motion.div variants={itemVariants} className="space-y-4">
                        <h3 className="text-white font-semibold">Quick Links</h3>
                        <ul className="space-y-2">
                            {quickLinks.map((link, idx) => (
                                <li key={idx}>
                                    <Link
                                        to={link.to}
                                        className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Resources */}
                    <motion.div variants={itemVariants} className="space-y-4">
                        <h3 className="text-white font-semibold">Resources</h3>
                        <ul className="space-y-2">
                            {resources.map((link, idx) => (
                                <li key={idx}>
                                    <Link
                                        to={link.to}
                                        className="text-gray-400 hover:text-blue-400 transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </motion.div>

                    {/* Contact Info */}
                    <motion.div variants={itemVariants} className="space-y-4">
                        <h3 className="text-white font-semibold">Contact</h3>
                        <div className="space-y-3">
                            <div className="flex gap-3 items-start">
                                <Mail className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                                <a href="mailto:support@mindfulai.com" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                                    support@mindfulai.com
                                </a>
                            </div>
                            <div className="flex gap-3 items-start">
                                <Phone className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                                <a href="tel:+1234567890" className="text-gray-400 hover:text-blue-400 transition-colors text-sm">
                                    +1 (234) 567-890
                                </a>
                            </div>
                            <div className="flex gap-3 items-start">
                                <MapPin className="w-5 h-5 text-blue-400 flex-shrink-0 mt-1" />
                                <p className="text-gray-400 text-sm">
                                    San Francisco, CA 94105
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </motion.div>

                {/* Divider */}
                <div className="border-t border-gray-800 my-8"></div>

                {/* Bottom Bar */}
                <motion.div
                    variants={itemVariants}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    className="flex flex-col md:flex-row justify-between items-center text-sm text-gray-400"
                >
                    <p>&copy; {new Date().getFullYear()} MindfulAI. All rights reserved.</p>
                    <div className="flex gap-6 mt-4 md:mt-0">
                        <Link to="#" className="hover:text-blue-400 transition-colors">
                            Privacy Policy
                        </Link>
                        <Link to="#" className="hover:text-blue-400 transition-colors">
                            Terms of Service
                        </Link>
                        <Link to="#" className="hover:text-blue-400 transition-colors">
                            Sitemap
                        </Link>
                    </div>
                </motion.div>
            </div>
        </footer>
    );
};

export default Footer;
