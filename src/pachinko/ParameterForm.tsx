import React from 'react';
import { SimulationConfig } from './types';

interface ParameterFormProps {
    config: SimulationConfig;
    onConfigChange: (newConfig: SimulationConfig) => void;
    onRunSimulation: () => void;
    isSimulating: boolean;
}

export const ParameterForm: React.FC<ParameterFormProps> = ({
    config,
    onConfigChange,
    onRunSimulation,
    isSimulating,
}) => {
    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;
        onConfigChange({
            ...config,
            [name]: Number(value),
        });
    };

    return (
        <div className="pachinko-card">
            <h3 className="card-title">設定パラメータ</h3>

            <div className="form-group">
                <label className="form-label">通常時大当たり確率 (1/x)</label>
                <input
                    type="number"
                    name="jackpotProbability"
                    className="form-input"
                    value={config.jackpotProbability}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label className="form-label">確変突入率 (%)</label>
                <input
                    type="number"
                    name="rushEntryRate"
                    className="form-input"
                    value={config.rushEntryRate}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label className="form-label">確変継続率 (%)</label>
                <input
                    type="number"
                    name="rushContinuationRate"
                    className="form-input"
                    value={config.rushContinuationRate}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label className="form-label">確変中大当たり確率 (1/x)</label>
                <input
                    type="number"
                    name="rushJackpotProbability"
                    className="form-input"
                    value={config.rushJackpotProbability}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label className="form-label">時短回転数</label>
                <input
                    type="number"
                    name="timeReductionSpins"
                    className="form-input"
                    value={config.timeReductionSpins}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label className="form-label">1回転あたりの消費球数</label>
                <input
                    type="number"
                    name="ballsPerSpin"
                    className="form-input"
                    value={config.ballsPerSpin}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label className="form-label">通常大当たり払い出し球数</label>
                <input
                    type="number"
                    name="payoutPerJackpot"
                    className="form-input"
                    value={config.payoutPerJackpot}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label className="form-label">確変大当たり払い出し球数</label>
                <input
                    type="number"
                    name="payoutPerRushJackpot"
                    className="form-input"
                    value={config.payoutPerRushJackpot}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label className="form-label">シミュレーション回転数</label>
                <input
                    type="number"
                    name="totalSpins"
                    className="form-input"
                    value={config.totalSpins}
                    onChange={handleChange}
                />
            </div>

            <div className="form-group">
                <label className="form-label">試行回数 (モンテカルロ)</label>
                <input
                    type="number"
                    name="trialCount"
                    className="form-input"
                    value={config.trialCount}
                    onChange={handleChange}
                />
            </div>

            <button
                className="btn-simulate"
                onClick={onRunSimulation}
                disabled={isSimulating}
            >
                {isSimulating ? '計算中...' : 'シミュレーション開始'}
            </button>
        </div>
    );
};
