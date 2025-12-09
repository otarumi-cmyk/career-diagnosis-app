import React, { useState } from 'react';
import './pachinko.css';
import { SimulationConfig, AggregatedResult } from './types';
import { PachinkoSimulator } from './pachinkoSimulator';
import { ParameterForm } from './ParameterForm';
import { ResultDisplay } from './ResultDisplay';

const DEFAULT_CONFIG: SimulationConfig = {
    jackpotProbability: 319,
    rushEntryRate: 65,
    rushContinuationRate: 80,
    rushJackpotProbability: 31.9,
    timeReductionSpins: 100,
    ballsPerSpin: 15, // ヘソ賞球を考慮して実質消費を調整する場合もあるが、ここでは単純消費
    payoutPerJackpot: 450, // 通常時 (例: 3R)
    payoutPerRushJackpot: 1500, // 確変時 (例: 10R)
    initialBalls: 2500, // 1万円分
    totalSpins: 1000,
    trialCount: 100, // デフォルト試行回数
};

export const PachinkoApp: React.FC = () => {
    const [config, setConfig] = useState<SimulationConfig>(DEFAULT_CONFIG);
    const [result, setResult] = useState<AggregatedResult | null>(null);
    const [isSimulating, setIsSimulating] = useState(false);

    const handleRunSimulation = async () => {
        setIsSimulating(true);

        // UIブロックを防ぐため、少し待ってから実行
        setTimeout(() => {
            try {
                const simulator = new PachinkoSimulator(config);
                const aggregatedResult = simulator.runMonteCarloSimulation();
                setResult(aggregatedResult);
            } catch (error) {
                console.error("Simulation failed:", error);
                alert("シミュレーション中にエラーが発生しました。");
            } finally {
                setIsSimulating(false);
            }
        }, 100);
    };

    return (
        <div className="pachinko-app">
            <header className="pachinko-header">
                <h1 className="pachinko-title">Pachinko Simulator</h1>
                <p className="pachinko-subtitle">Advanced Monte Carlo Simulation Engine</p>
            </header>

            <div className="pachinko-container">
                <ParameterForm
                    config={config}
                    onConfigChange={setConfig}
                    onRunSimulation={handleRunSimulation}
                    isSimulating={isSimulating}
                />
                <ResultDisplay result={result} />
            </div>
        </div>
    );
};
