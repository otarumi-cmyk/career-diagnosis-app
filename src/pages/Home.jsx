import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle, Clock, Sparkles } from 'lucide-react';

export default function Home({ onStart }) {
    return (
        <div className="home-container">
            {/* Hero Section */}
            <section style={{
                padding: '60px 20px',
                textAlign: 'center',
                background: 'linear-gradient(180deg, #fff0f3 0%, #ffffff 100%)',
                minHeight: '60vh',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                alignItems: 'center'
            }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                >
                    <div style={{ marginBottom: '32px' }}>
                        <img
                            src="/src/assets/hero_illustration.png"
                            alt="Love & Job Illustration"
                            style={{
                                maxWidth: '100%',
                                height: 'auto',
                                maxHeight: '300px',
                                filter: 'drop-shadow(0 10px 20px rgba(244, 63, 94, 0.2))'
                            }}
                        />
                    </div>

                    <h1 style={{
                        fontSize: 'clamp(2.5rem, 5vw, 4rem)',
                        lineHeight: '1.2',
                        marginBottom: '24px',
                        color: '#881337',
                        fontWeight: '800'
                    }}>
                        あなたの<span style={{ color: '#f43f5e' }}>恋のスタイル</span>で、<br />
                        天職が見つかる。
                    </h1>

                    <p style={{
                        fontSize: 'clamp(1rem, 2vw, 1.25rem)',
                        color: '#9f1239',
                        marginBottom: '40px',
                        maxWidth: '600px',
                        marginLeft: 'auto',
                        marginRight: 'auto'
                    }}>
                        デートの決め方、喧嘩の仲直り...<br className="mobile-break" />
                        恋愛の行動パターンから、あなたの仕事の才能を分析します。
                    </p>

                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={onStart}
                        style={{
                            background: 'linear-gradient(135deg, #f43f5e 0%, #e11d48 100%)',
                            color: 'white',
                            padding: '18px 40px',
                            fontSize: '1.2rem',
                            fontWeight: 'bold',
                            borderRadius: '50px',
                            boxShadow: '0 10px 25px -5px rgba(225, 29, 72, 0.5)',
                            display: 'inline-flex',
                            alignItems: 'center',
                            gap: '12px'
                        }}
                    >
                        診断を始める <ArrowRight />
                    </motion.button>
                </motion.div>
            </section>

            {/* Features Section */}
            <section style={{ padding: '80px 20px', background: 'white' }}>
                <div style={{ maxWidth: '1000px', margin: '0 auto' }}>
                    <div style={{
                        display: 'grid',
                        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))',
                        gap: '40px'
                    }}>
                        <FeatureCard
                            icon={<Clock size={32} color="#3b82f6" />}
                            title="たった3分で完了"
                            description="忙しいあなたでも大丈夫。5つの質問に答えるだけで、すぐに結果がわかります。"
                        />
                        <FeatureCard
                            icon={<CheckCircle size={32} color="#3b82f6" />}
                            title="性格から分析"
                            description="独自のアルゴリズムが、あなたの隠れた才能や性格特性を読み解きます。"
                        />
                        <FeatureCard
                            icon={<Sparkles size={32} color="#3b82f6" />}
                            title="新しい発見"
                            description="自分では気づかなかった適職や、意外な才能に出会えるかもしれません。"
                        />
                    </div>
                </div>
            </section>

            <style>{`
        @media (max-width: 600px) {
          .mobile-break { display: none; }
        }
      `}</style>
        </div>
    );
}

function FeatureCard({ icon, title, description }) {
    return (
        <motion.div
            whileHover={{ y: -10 }}
            style={{
                padding: '40px',
                borderRadius: '32px',
                background: 'white',
                textAlign: 'left',
                boxShadow: '0 10px 40px rgba(0,0,0,0.05)',
                border: '1px solid #f1f5f9',
                transition: 'box-shadow 0.3s ease'
            }}
        >
            <div style={{
                marginBottom: '24px',
                background: '#eff6ff',
                width: '64px',
                height: '64px',
                borderRadius: '20px',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center'
            }}>
                {icon}
            </div>
            <h3 style={{ fontSize: '1.4rem', marginBottom: '16px', color: '#1e293b', fontWeight: 'bold' }}>{title}</h3>
            <p style={{ color: '#64748b', lineHeight: '1.8', fontSize: '1.05rem' }}>{description}</p>
        </motion.div>
    );
}

