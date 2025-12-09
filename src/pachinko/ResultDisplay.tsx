import React from 'react';
import { AggregatedResult } from './types';

interface ResultDisplayProps {
    result: AggregatedResult | null;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
    if (!result) {
        return (
            <div className="pachinko-card" style={{ textAlign: 'center', padding: '3rem' }}>
                <p style={{ color: '#666' }}>左側のパネルでパラメータを設定し、<br />シミュレーションを開始してください。</p>
            </div>
        );
    }

    const formatNumber = (num: number) => Math.round(num).toLocaleString();
    const formatMoney = (num: number) => {
        const val = Math.round(num);
        return val > 0 ? `+${val.toLocaleString()}` : val.toLocaleString();
    };

    return (
        <div className="pachinko-card">
            <h3 className="card-title">シミュレーション結果 (平均値)</h3>

            <div className="result-grid">
                <div className="stat-card">
                    <div className="stat-label">期待収支 (球)</div>
                    <div className={`stat-value ${result.averageNetBalance >= 0 ? 'positive' : 'negative'}`}>
                        {formatMoney(result.averageNetBalance)}
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-label">勝率</div>
                    <div className="stat-value">
                        {result.winRate.toFixed(1)}%
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-label">出玉率 (機械割)</div>
                    <div className={`stat-value ${result.averagePayoutRate >= 100 ? 'positive' : 'negative'}`}>
                        {result.averagePayoutRate.toFixed(1)}%
                    </div>
                </div>

                <div className="stat-card">
                    <div className="stat-label">平均消費球数</div>
                    <div className="stat-value">{formatNumber(result.averageConsumedBalls)}</div>
                </div>

                <div className="stat-card">
                    <div className="stat-label">平均払い出し球数</div>
                    <div className="stat-value">{formatNumber(result.averagePayoutBalls)}</div>
                </div>

                <div className="stat-card">
                    <div className="stat-label">平均大当たり回数</div>
                    <div className="stat-value">{result.averageJackpotCount.toFixed(1)}回</div>
                </div>

                <div className="stat-card">
                    <div className="stat-label">最高収支</div>
                    <div className="stat-value positive">+{formatNumber(result.maxBalance)}</div>
                </div>

                <div className="stat-card">
                    <div className="stat-label">最低収支</div>
                    <div className="stat-value negative">{formatNumber(result.minBalance)}</div>
                </div>
            </div>

            <h3 className="card-title" style={{ marginTop: '2rem' }}>収支分布イメージ</h3>
            <div className="chart-container">
                {/* ここにグラフライブラリを導入可能。現在は簡易表示 */}
                <div style={{ width: '100%', height: '100%', display: 'flex', alignItems: 'flex-end', gap: '2px' }}>
                    {/* 簡易的なバーチャートのプレースホルダー */}
                    <div style={{ width: '100%', textAlign: 'center', color: '#444' }}>
                        グラフ表示エリア (Chart.js等を導入で詳細化可能)
                    </div>
                </div>
            </div>
        </div>
    );
};
