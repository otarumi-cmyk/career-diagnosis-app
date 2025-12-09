import React from "react";
import { motion } from "framer-motion";
import {
    Radar,
    RadarChart,
    PolarGrid,
    PolarAngleAxis,
    PolarRadiusAxis,
    ResponsiveContainer,
} from "recharts";
import { ResultType } from "../data/types";
import { RefreshCw, Share2 } from "lucide-react";

type Props = {
    result: ResultType;
    scores: {
        passion: number;
        lead: number;
        stimulation: number;
    };
    onRetry: () => void;
};

export const ResultView: React.FC<Props> = ({ result, scores, onRetry }) => {
    // Normalize scores for 6-axis radar chart
    // Max score is theoretically 10 (5 questions * 2 points)
    const data = [
        { subject: "情熱", A: Math.max(0, scores.passion), fullMark: 10 },
        { subject: "リード", A: Math.max(0, scores.lead), fullMark: 10 },
        { subject: "刺激", A: Math.max(0, scores.stimulation), fullMark: 10 },
        { subject: "慎重", A: Math.max(0, -scores.passion), fullMark: 10 },
        { subject: "サポート", A: Math.max(0, -scores.lead), fullMark: 10 },
        { subject: "安定", A: Math.max(0, -scores.stimulation), fullMark: 10 },
    ];

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="result-container"
        >
            <div className="result-header">
                <p className="result-subtitle">あなたの診断結果は...</p>
                <h1 className="result-title">{result.title}</h1>
                <p className="result-catchphrase">{result.catchphrase}</p>
            </div>

            <div className="chart-container">
                <ResponsiveContainer width="100%" height={300}>
                    <RadarChart cx="50%" cy="50%" outerRadius="80%" data={data}>
                        <PolarGrid stroke="#ffdecb" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: "#4A3728", fontSize: 12 }} />
                        <PolarRadiusAxis angle={30} domain={[0, 10]} tick={false} axisLine={false} />
                        <Radar
                            name="My Stats"
                            dataKey="A"
                            stroke="#FF7B54"
                            strokeWidth={3}
                            fill="#FF7B54"
                            fillOpacity={0.5}
                        />
                    </RadarChart>
                </ResponsiveContainer>
            </div>

            <div className="result-section">
                <h3 className="section-title">💕 恋愛スタイル</h3>
                <p className="section-text">{result.loveStyle.summary}</p>

                <div className="analysis-box strength">
                    <h4>✨ 勝ちパターン</h4>
                    <p>{result.loveStyle.strength}</p>
                </div>

                <div className="analysis-box weakness">
                    <h4>⚠️ 陥りやすい罠</h4>
                    <p>{result.loveStyle.weakness}</p>
                </div>
            </div>

            <div className="result-section">
                <h3 className="section-title">💼 あなたの適職</h3>
                <div className="job-card">
                    <h4>{result.job.title}</h4>
                    <p>{result.job.description}</p>
                    <div className="job-tags">
                        {result.job.recommendations.map((job, i) => (
                            <span key={i} className="job-tag">{job}</span>
                        ))}
                    </div>
                </div>
            </div>

            <div className="result-section">
                <h3 className="section-title">🤝 相性診断</h3>
                <div className="compatibility-grid">
                    <div className="comp-box best">
                        <span>最高の相性</span>
                        <strong>{result.compatibility.best}</strong>
                    </div>
                    <div className="comp-box good">
                        <span>良い相性</span>
                        <strong>{result.compatibility.good}</strong>
                    </div>
                </div>
            </div>

            <div className="action-buttons">
                <button className="share-button">
                    <Share2 size={18} /> 結果をシェアする
                </button>
                <button className="retry-button" onClick={onRetry}>
                    <RefreshCw size={18} /> もう一度診断する
                </button>
            </div>
        </motion.div>
    );
};
