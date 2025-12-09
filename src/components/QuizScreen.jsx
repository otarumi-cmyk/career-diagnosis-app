import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function QuizScreen({ question, currentStep, totalSteps, onAnswer }) {
    const progress = ((currentStep + 1) / totalSteps) * 100;

    return (
        <div style={{ width: '100%', maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
            {/* Progress Bar */}
            <div style={{ marginBottom: '24px', background: '#ffe4e6', borderRadius: '10px', height: '8px', overflow: 'hidden' }}>
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                    style={{ height: '100%', background: '#f43f5e' }}
                />
            </div>

            <div style={{ marginBottom: '16px', color: '#9f1239', fontSize: '0.9rem', fontWeight: 'bold', textAlign: 'center' }}>
                QUESTION {currentStep + 1} / {totalSteps}
            </div>

            <AnimatePresence mode="wait">
                <motion.div
                    key={question.id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.3 }}
                    style={{
                        background: 'white',
                        padding: '32px',
                        borderRadius: '24px',
                        boxShadow: '0 10px 30px rgba(244, 63, 94, 0.1)',
                        border: '1px solid #ffe4e6'
                    }}
                >
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '32px', color: '#881337', textAlign: 'center' }}>
                        {question.text}
                    </h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {question.options.map((option, index) => (
                            <motion.button
                                key={index}
                                whileHover={{
                                    scale: 1.02,
                                    backgroundColor: '#fff0f3',
                                    borderColor: '#f43f5e',
                                    boxShadow: '0 4px 12px rgba(244, 63, 94, 0.15)'
                                }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => onAnswer(option.scores)}
                                style={{
                                    padding: '24px',
                                    textAlign: 'left',
                                    background: 'white',
                                    border: '2px solid #ffe4e6',
                                    borderRadius: '20px',
                                    fontSize: '1.1rem',
                                    color: '#4c0519',
                                    transition: 'all 0.2s ease',
                                    fontWeight: '600',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'space-between',
                                    width: '100%',
                                    cursor: 'pointer'
                                }}
                            >
                                <span>{option.text}</span>
                                <span style={{
                                    width: '24px',
                                    height: '24px',
                                    borderRadius: '50%',
                                    border: '2px solid #f43f5e',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                    opacity: 0.5
                                }}>
                                    <span style={{ width: '12px', height: '12px', background: '#f43f5e', borderRadius: '50%', opacity: 0 }} />
                                </span>
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
