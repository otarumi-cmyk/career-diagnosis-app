import React from 'react';
import { motion } from 'framer-motion';
import { RefreshCw, Share2, Heart } from 'lucide-react';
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
                boxShadow: '0 20px 40px rgba(244, 63, 94, 0.15)',
                textAlign: 'center',
                maxWidth: '800px',
                width: '100%',
                margin: '0 auto',
                border: '1px solid #ffe4e6'
            }}
        >
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ delay: 0.3, type: 'spring' }}
                style={{
                    width: '120px',
                    height: '120px',
                    margin: '0 auto 24px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center'
                }}
            >
                {/* Dynamic Icon Selection with Fallbacks */}
                {(() => {
                    let iconSrc;
                    if (resultType.id === 'innovator') iconSrc = '/src/assets/icon_innovator.png';
                    else if (resultType.id === 'executor') iconSrc = '/src/assets/icon_executor.png';
                    else if (resultType.id === 'communicator') iconSrc = '/src/assets/icon_innovator.png'; // Fallback to innovator (similar vibe)
                    else iconSrc = '/src/assets/icon_executor.png'; // Fallback to executor (similar vibe)

                    return (
                        <img
                            src={iconSrc}
                            alt={resultType.name}
                            style={{
                                width: '100%',
                                height: '100%',
                                objectFit: 'contain',
                                filter: 'drop-shadow(0 4px 8px rgba(0,0,0,0.1))'
                            }}
                        />
                    );
                })()}
            </motion.div>

            <p style={{ color: '#9f1239', marginBottom: '8px', fontWeight: 'bold', letterSpacing: '0.05em' }}>あなたの適職タイプは...</p>
            <h2 style={{ fontSize: '2.5rem', marginBottom: '24px', color: resultType.color, fontWeight: '800' }}>
                {resultType.name}
            </h2>

            <p style={{ color: '#4c0519', lineHeight: '1.8', marginBottom: '40px', fontSize: '1.1rem' }}>
                {resultType.description}
            </p>

            <div style={{ marginBottom: '40px', textAlign: 'left', background: 'linear-gradient(135deg, #fff0f3 0%, #fff 100%)', padding: '32px', borderRadius: '24px', border: '1px solid #ffe4e6' }}>
                <h3 style={{ fontSize: '1.2rem', marginBottom: '20px', color: '#881337', display: 'flex', alignItems: 'center', gap: '12px', fontWeight: '800' }}>
                    <span style={{ width: '6px', height: '24px', background: '#f43f5e', borderRadius: '4px' }}></span>
                    あなたにぴったりの職業
                </h3>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
                    {resultType.jobs.map((job, index) => (
                        <motion.span
                            key={index}
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 + index * 0.1 }}
                            style={{
                                background: 'white',
                                padding: '12px 24px',
                                borderRadius: '50px',
                                fontSize: '1rem',
                                color: '#be123c',
                                boxShadow: '0 4px 15px rgba(244, 63, 94, 0.1)',
                                border: '1px solid #fecdd3',
                                fontWeight: 'bold',
                                display: 'inline-block'
                            }}
                        >
                            {job}
                        </motion.span>
                    ))}
                </div>
            </div>

            <div style={{ display: 'flex', gap: '20px', justifyContent: 'center', flexWrap: 'wrap' }}>
                <motion.button
                    whileHover={{ scale: 1.05, backgroundColor: '#f8fafc' }}
                    whileTap={{ scale: 0.95 }}
                    onClick={onRetry}
                    style={{
                        background: 'white',
                        border: '2px solid #cbd5e1',
                        color: '#64748b',
                        padding: '16px 32px',
                        borderRadius: '50px',
                        fontSize: '1rem',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        cursor: 'pointer',
                        boxShadow: '0 4px 6px rgba(0,0,0,0.05)'
                    }}
                >
                    <RefreshCw size={20} /> もう一度診断
                </motion.button>

                <motion.button
                    whileHover={{ scale: 1.05, boxShadow: '0 10px 25px rgba(29, 161, 242, 0.4)' }}
                    whileTap={{ scale: 0.95 }}
                    style={{
                        background: 'linear-gradient(135deg, #1da1f2 0%, #0c85d0 100%)',
                        color: 'white',
                        border: 'none',
                        padding: '16px 32px',
                        borderRadius: '50px',
                        fontSize: '1rem',
                        fontWeight: 'bold',
                        display: 'flex',
                        alignItems: 'center',
                        gap: '10px',
                        cursor: 'pointer',
                        boxShadow: '0 4px 15px rgba(29, 161, 242, 0.3)'
                    }}
                    onClick={() => alert('シェア機能は未実装です！')}
                >
                    <Share2 size={20} /> 結果をシェア
                </motion.button>
            </div>
        </motion.div>
    );
}
