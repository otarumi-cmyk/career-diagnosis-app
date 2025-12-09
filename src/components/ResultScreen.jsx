import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Share2, CheckCircle } from 'lucide-react';
import { types } from '../data/types';

export default function ResultScreen({ scores, onRetry }) {
    // Calculate result
    const resultType = types.reduce((prev, current) => {
        return (scores[current.id] || 0) > (scores[prev.id] || 0) ? current : prev;
    }, types[0]);

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="result-container"
            style={{
                background: 'white',
                padding: '40px',
                borderRadius: '24px',
                boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
                textAlign: 'center',
                maxWidth: '100%',
                width: '100%'
            }}
        >
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: 'spring' }}
                style={{
                    width: '80px',
                    height: '80px',
                    background: resultType.color,
                    borderRadius: '50%',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    margin: '0 auto 24px',
                    color: 'white'
                }}
            >
                <CheckCircle size={40} />
            </motion.div>

            <p style={{ color: '#64748b', marginBottom: '8px', fontWeight: 'bold' }}>あなたの適職タイプは...</p>
            <h2 style={{ fontSize: '2rem', marginBottom: '24px', color: resultType.color }}>
                {resultType.name}
            </h2>

            <p style={{ color: '#334155', lineHeight: '1.8', marginBottom: '32px', fontSize: '1.1rem' }}>
                {resultType.description}
            </p>

            <div style={{ marginBottom: '40px', textAlign: 'left', background: '#f8fafc', padding: '24px', borderRadius: '16px' }}>
                <h3 style={{ fontSize: '1rem', marginBottom: '16px', color: '#475569' }}>おすすめの職業</h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    {resultType.jobs.map((job, index) => (
                        <span key={index} style={{
                            background: 'white',
                            padding: '8px 16px',
                            borderRadius: '20px',
                            fontSize: '0.9rem',
                            color: '#334155',
                            boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
                            border: '1px solid #e2e8f0'
                        }}>
                            {job}
                        </span>
                    ))}
                </div>
            </div>

            <div style={{ display: 'flex', gap: '16px', justifyContent: 'center' }}>
                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onRetry}
                    style={{
                        background: 'white',
                        border: '2px solid #e2e8f0',
                        color: '#64748b',
                        padding: '14px 24px',
                        borderRadius: '50px',
                        fontSize: '1rem',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}
                >
                    <RefreshCw size={18} /> もう一度
                </motion.button>

                <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        background: '#1da1f2',
                        color: 'white',
                        padding: '14px 24px',
                        borderRadius: '50px',
                        fontSize: '1rem',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '8px'
                    }}
                    onClick={() => alert('シェア機能は未実装です！')}
                >
                    <Share2 size={18} /> シェア
                </motion.button>
            </div>
        </motion.div>
    );
}
