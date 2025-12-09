import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function QuizScreen({ question, currentStep, totalSteps, onAnswer }) {
    const progress = ((currentStep + 1) / totalSteps) * 100;

    return (
        <div style={{ width: '100%' }}>
            {/* Progress Bar */}
            <div style={{ marginBottom: '24px', background: '#e2e8f0', borderRadius: '10px', height: '8px', overflow: 'hidden' }}>
                <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${progress}%` }}
                    transition={{ duration: 0.5 }}
                    style={{ height: '100%', background: '#3b82f6' }}
                />
            </div>

            <div style={{ marginBottom: '16px', color: '#64748b', fontSize: '0.9rem', fontWeight: 'bold' }}>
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
                        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
                    }}
                >
                    <h2 style={{ fontSize: '1.5rem', marginBottom: '32px', color: '#1e293b' }}>
                        {question.text}
                    </h2>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                        {question.options.map((option, index) => (
                            <motion.button
                                key={index}
                                whileHover={{ scale: 1.02, backgroundColor: '#f1f5f9' }}
                                whileTap={{ scale: 0.98 }}
                                onClick={() => onAnswer(option.scores)}
                                style={{
                                    padding: '20px',
                                    textAlign: 'left',
                                    background: 'white',
                                    border: '2px solid #e2e8f0',
                                    borderRadius: '16px',
                                    fontSize: '1rem',
                                    color: '#334155',
                                    transition: 'border-color 0.2s',
                                    fontWeight: '500'
                                }}
                            >
                                {option.text}
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            </AnimatePresence>
        </div>
    );
}
