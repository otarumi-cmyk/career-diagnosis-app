import React, { useState } from "react";
import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react"; // Using Lucide for LINE icon approximation

type Props = {
    onComplete: () => void;
};

export const LineGate: React.FC<Props> = ({ onComplete }) => {
    const [isRegistered, setIsRegistered] = useState(false);

    const handleRegister = () => {
        // Simulate API call / Window open
        // window.open("https://line.me/...", "_blank");
        setTimeout(() => {
            setIsRegistered(true);
        }, 1000);
    };

    return (
        <div className="line-gate-container">
            {!isRegistered ? (
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="gate-card"
                >
                    <div className="gate-header">
                        <span className="emoji">🎉</span>
                        <h2>診断完了！</h2>
                        <p>あなたのタイプが判明しました</p>
                    </div>

                    <div className="mystery-box">
                        <div className="mystery-content">
                            <span className="question-mark">?</span>
                            <span className="label">LOVE & JOB</span>
                        </div>
                    </div>

                    <div className="gate-body">
                        <p>結果を見るには<br />LINE友だち追加が必要です</p>

                        <button className="line-button" onClick={handleRegister}>
                            <MessageCircle className="icon" />
                            LINE友だち追加する
                        </button>

                        <ul className="benefits">
                            <li>✅ 完全無料</li>
                            <li>✅ 1タップで登録完了</li>
                            <li>✅ 詳細な診断結果をお届け</li>
                        </ul>
                    </div>
                </motion.div>
            ) : (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="gate-card success"
                >
                    <div className="gate-header">
                        <span className="emoji">✅</span>
                        <h2>登録ありがとう！</h2>
                        <p>準備ができました🎊</p>
                    </div>

                    <button className="result-button" onClick={onComplete}>
                        🧡 診断結果を見る 🧡
                    </button>
                </motion.div>
            )}
        </div>
    );
};
