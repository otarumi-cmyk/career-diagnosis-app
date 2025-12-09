export interface SimulationConfig {
    jackpotProbability: number; // 通常時大当たり確率 (例: 319)
    rushEntryRate: number; // 確変突入率 (%)
    rushContinuationRate: number; // 確変継続率 (%)
    rushJackpotProbability: number; // 確変中大当たり確率 (例: 31.9)
    timeReductionSpins: number; // 時短回転数
    ballsPerSpin: number; // 1回転あたりの消費球数
    payoutPerJackpot: number; // 通常大当たり払い出し球数
    payoutPerRushJackpot: number; // 確変大当たり払い出し球数
    initialBalls: number; // 初期持ち球数
    totalSpins: number; // シミュレーション回転数
    trialCount: number; // 試行回数（モンテカルロシミュレーション用）
}

export interface SimulationResult {
    totalConsumedBalls: number; // 総消費球数
    totalPayoutBalls: number; // 総払い出し球数
    netBalance: number; // 収支
    jackpotCount: number; // 大当たり回数
    rushJackpotCount: number; // 確変大当たり回数
    normalJackpotCount: number; // 通常大当たり回数
    maxRushCount: number; // 最大連チャン数
    payoutRate: number; // 出玉率
    history: number[]; // 収支推移（グラフ用、軽量化のため間引き推奨）
}

export interface AggregatedResult {
    averageConsumedBalls: number;
    averagePayoutBalls: number;
    averageNetBalance: number;
    averageJackpotCount: number;
    averagePayoutRate: number;
    winRate: number; // 勝率（プラス収支の割合）
    maxBalance: number; // 最高収支
    minBalance: number; // 最低収支
    distribution: number[]; // 収支分布（ヒストグラム用）
}
