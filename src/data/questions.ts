export type Answer = {
    text: string;
    scores: {
        passion?: number;
        lead?: number;
        stimulation?: number;
    };
};

export type Question = {
    id: number;
    category: string;
    text: string;
    answers: Answer[];
};

export const questions: Question[] = [
    // --- 軸1: 情熱 vs 慎重 (Passion) ---
    {
        id: 1,
        category: "出会い・アプローチ",
        text: "気になる人ができたら？",
        answers: [
            { text: "すぐにアプローチする", scores: { passion: 2 } },
            { text: "まず友達になってから", scores: { passion: 1 } },
            { text: "相手の反応を見て決める", scores: { passion: -1 } },
            { text: "じっくり様子を見る", scores: { passion: -2 } },
        ],
    },
    {
        id: 2,
        category: "出会い・アプローチ",
        text: "好きな人の連絡先を知ったら？",
        answers: [
            { text: "その日のうちに連絡", scores: { passion: 2 } },
            { text: "2-3日考えてから連絡", scores: { passion: 1 } },
            { text: "きっかけを待つ", scores: { passion: -1 } },
            { text: "自然な流れを待つ", scores: { passion: -2 } },
        ],
    },
    {
        id: 3,
        category: "出会い・アプローチ",
        text: "デートに誘うタイミングは？",
        answers: [
            { text: "思い立ったらすぐ", scores: { passion: 2 } },
            { text: "イベントに合わせて", scores: { passion: 1 } },
            { text: "良い機会があれば", scores: { passion: -1 } },
            { text: "関係が深まってから", scores: { passion: -2 } },
        ],
    },
    {
        id: 4,
        category: "出会い・アプローチ",
        text: "告白するなら？",
        answers: [
            { text: "気持ちが高まった瞬間", scores: { passion: 2 } },
            { text: "成功確率が高そうな時", scores: { passion: 1 } },
            { text: "ムードの良い時", scores: { passion: -1 } },
            { text: "相手からのサインを待つ", scores: { passion: -2 } },
        ],
    },
    {
        id: 5,
        category: "出会い・アプローチ",
        text: "恋の駆け引きについて",
        answers: [
            { text: "あまり考えず直球勝負", scores: { passion: 2 } },
            { text: "少しは駆け引きも必要", scores: { passion: 1 } },
            { text: "場面に応じて使い分け", scores: { passion: -1 } },
            { text: "素直に気持ちを伝えたい", scores: { passion: -2 } },
        ],
    },

    // --- 軸2: リード vs サポート (Lead) ---
    {
        id: 6,
        category: "デート・関係性",
        text: "デートプランは？",
        answers: [
            { text: "自分が全部決めたい", scores: { lead: 2 } },
            { text: "提案して相手に選んでもらう", scores: { lead: 1 } },
            { text: "一緒に決めたい", scores: { lead: -1 } },
            { text: "相手に任せたい", scores: { lead: -2 } },
        ],
    },
    {
        id: 7,
        category: "デート・関係性",
        text: "恋人との意見が違う時",
        answers: [
            { text: "自分の意見を主張する", scores: { lead: 2 } },
            { text: "話し合いでリードする", scores: { lead: 1 } },
            { text: "お互いの中間点を探す", scores: { lead: -1 } },
            { text: "相手に合わせることが多い", scores: { lead: -2 } },
        ],
    },
    {
        id: 8,
        category: "デート・関係性",
        text: "サプライズについて",
        answers: [
            { text: "サプライズしたい派", scores: { lead: 2 } },
            { text: "盛り上げ役になりたい", scores: { lead: 1 } },
            { text: "一緒に楽しみたい", scores: { lead: -1 } },
            { text: "されると嬉しい派", scores: { lead: -2 } },
        ],
    },
    {
        id: 9,
        category: "デート・関係性",
        text: "困っている恋人に対して",
        answers: [
            { text: "解決策を提示する", scores: { lead: 2 } },
            { text: "方向性を一緒に考える", scores: { lead: 1 } },
            { text: "まず話を聞く", scores: { lead: -1 } },
            { text: "そばにいて支える", scores: { lead: -2 } },
        ],
    },
    {
        id: 10,
        category: "デート・関係性",
        text: "カップルでの役割は？",
        answers: [
            { text: "引っ張っていく人", scores: { lead: 2 } },
            { text: "ムードを作る人", scores: { lead: 1 } },
            { text: "バランスを取る人", scores: { lead: -1 } },
            { text: "支える人", scores: { lead: -2 } },
        ],
    },

    // --- 軸3: 刺激 vs 安定 (Stimulation) ---
    {
        id: 11,
        category: "理想・将来",
        text: "理想のデートは？",
        answers: [
            { text: "新しい場所やアクティビティ", scores: { stimulation: 2 } },
            { text: "話題のスポット巡り", scores: { stimulation: 1 } },
            { text: "お気に入りの場所でゆっくり", scores: { stimulation: -1 } },
            { text: "おうちでまったり", scores: { stimulation: -2 } },
        ],
    },
    {
        id: 12,
        category: "理想・将来",
        text: "恋人との将来で大切なのは？",
        answers: [
            { text: "一緒にいてワクワクすること", scores: { stimulation: 2 } },
            { text: "成長し合える関係", scores: { stimulation: 1 } },
            { text: "穏やかな日常", scores: { stimulation: -1 } },
            { text: "安心できる関係", scores: { stimulation: -2 } },
        ],
    },
    {
        id: 13,
        category: "理想・将来",
        text: "恋愛でのドキドキは？",
        answers: [
            { text: "ずっとドキドキしていたい", scores: { stimulation: 2 } },
            { text: "時々ドキドキがあればいい", scores: { stimulation: 1 } },
            { text: "安心感の中にドキドキ", scores: { stimulation: -1 } },
            { text: "安らぎの方が大切", scores: { stimulation: -2 } },
        ],
    },
    {
        id: 14,
        category: "理想・将来",
        text: "記念日の過ごし方は？",
        answers: [
            { text: "特別なイベントを企画", scores: { stimulation: 2 } },
            { text: "少し贅沢なお出かけ", scores: { stimulation: 1 } },
            { text: "ささやかなお祝い", scores: { stimulation: -1 } },
            { text: "いつも通りでもOK", scores: { stimulation: -2 } },
        ],
    },
    {
        id: 15,
        category: "理想・将来",
        text: "恋愛に求めるものは？",
        answers: [
            { text: "刺激と冒険", scores: { stimulation: 2 } },
            { text: "新鮮さと発見", scores: { stimulation: 1 } },
            { text: "信頼と絆", scores: { stimulation: -1 } },
            { text: "平穏と安心", scores: { stimulation: -2 } },
        ],
    },
];
