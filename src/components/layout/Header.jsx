import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Briefcase } from 'lucide-react';

export default function Header({ onNavigate }) {
    const [isOpen, setIsOpen] = useState(false);

    const toggleMenu = () => setIsOpen(!isOpen);

    const navItems = [
        { label: 'ホーム', value: 'home' },
        { label: '診断する', value: 'diagnosis' },
        { label: '適職とは', value: 'about' },
    ];

    return (
        <header style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            height: '70px',
            background: 'rgba(255, 255, 255, 0.9)',
            backdropFilter: 'blur(10px)',
            zIndex: 1000,
            borderBottom: '1px solid #e2e8f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 20px'
        }}>
            <div
                onClick={() => onNavigate('home')}
                style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: '8px',
                    cursor: 'pointer',
                    fontWeight: 'bold',
                    fontSize: '1.2rem',
                    color: '#e11d48'
                }}
            >
                <Briefcase size={24} />
                <span>Love & Job</span>
            </div>

            {/* Desktop Nav */}
            <nav className="desktop-nav" style={{ display: 'none' }}>
                {navItems.map((item) => (
                    <button
                        key={item.value}
                        onClick={() => onNavigate(item.value)}
                        style={{
                            background: 'none',
                            border: 'none',
                            padding: '8px 16px',
                            fontSize: '1rem',
                            color: '#64748b',
                            cursor: 'pointer',
                            fontWeight: 500
                        }}
                    >
                        {item.label}
                    </button>
                ))}
            </nav>

            {/* Mobile Menu Button */}
            <button
                className="mobile-menu-btn"
                onClick={toggleMenu}
                style={{
                    background: 'none',
                    border: 'none',
                    padding: '8px',
                    color: '#1e293b',
                    cursor: 'pointer'
                }}
            >
                {isOpen ? <X size={24} /> : <Menu size={24} />}
            </button>

            {/* Mobile Nav Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        style={{
                            position: 'absolute',
                            top: '70px',
                            left: 0,
                            right: 0,
                            background: 'white',
                            borderBottom: '1px solid #e2e8f0',
                            padding: '20px',
                            display: 'flex',
                            flexDirection: 'column',
                            gap: '16px',
                            boxShadow: '0 10px 20px rgba(0,0,0,0.05)'
                        }}
                    >
                        {navItems.map((item) => (
                            <button
                                key={item.value}
                                onClick={() => {
                                    onNavigate(item.value);
                                    setIsOpen(false);
                                }}
                                style={{
                                    background: 'none',
                                    border: 'none',
                                    padding: '12px',
                                    fontSize: '1.1rem',
                                    color: '#334155',
                                    textAlign: 'left',
                                    cursor: 'pointer',
                                    fontWeight: 500
                                }}
                            >
                                {item.label}
                            </button>
                        ))}
                    </motion.div>
                )}
            </AnimatePresence>

            <style>{`
        @media (min-width: 768px) {
          .desktop-nav { display: flex !important; gap: 16px; }
          .mobile-menu-btn { display: none !important; }
        }
      `}</style>
        </header>
    );
}
