import React from 'react';
import { motion } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';

export default function WelcomeScreen({ onStart }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="welcome-container"
            style={{
                textAlign: 'center',
                background: 'white',
                padding: '40px',
                borderRadius: '24px',
                boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
            }}
        >
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.2, type: 'spring' }}
                style={{ marginBottom: '20px', display: 'inline-block', color: '#3b82f6' }}
            >
                <Sparkles size={64} />
            </motion.div>

            <h1 style={{ fontSize: '2rem', marginBottom: '16px', color: '#1e293b' }}>
                あなたの適職診断
            </h1>
            <p style={{ color: '#64748b', marginBottom: '32px', lineHeight: '1.6' }}>
                5つの質問に答えるだけで、<br />
                あなたの性格にぴったりの職業が見つかります。
            </p>

            <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onStart}
                style={{
                    background: 'linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)',
                    color: 'white',
                    padding: '16px 32px',
                    fontSize: '1.1rem',
                    fontWeight: 'bold',
                    borderRadius: '50px',
                    display: 'inline-flex',
                    alignItems: 'center',
                    gap: '8px',
                    boxShadow: '0 4px 12px rgba(37, 99, 235, 0.3)'
                }}
            >
                診断を始める <ArrowRight size={20} />
            </motion.button>
        </motion.div>
    );
}
