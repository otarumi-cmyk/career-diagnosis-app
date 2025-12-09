export const questions = [
    {
        id: 1,
        text: "初デートのプラン、どう決める？",
        options: [
            { text: "サプライズで相手を驚かせたい！", scores: { innovator: 3, communicator: 1 } },
            { text: "相手の行きたい場所を徹底リサーチ", scores: { executor: 3, analyzer: 1 } },
            { text: "二人で話し合って決めたい", scores: { communicator: 3, executor: 1 } },
            { text: "その日の気分で自由に動く", scores: { innovator: 1, analyzer: 1 } } // Freedom
        ]
    },
    {
        id: 2,
        text: "恋人との喧嘩、どうやって仲直りする？",
        options: [
            { text: "情熱的に想いを伝えてハグ", scores: { communicator: 3, innovator: 1 } },
            { text: "何が悪かったか冷静に話し合う", scores: { analyzer: 3, executor: 1 } },
            { text: "美味しいものを食べて忘れる", scores: { innovator: 1, communicator: 1 } },
            { text: "相手の気が済むまで謝る・尽くす", scores: { executor: 3, communicator: 1 } }
        ]
    },
    {
        id: 3,
        text: "恋人へのプレゼント選びは？",
        options: [
            { text: "世界に一つだけのオリジナルを贈る", scores: { innovator: 3, analyzer: 1 } },
            { text: "実用性重視！相手が欲しがっていたもの", scores: { executor: 3, analyzer: 1 } },
            { text: "流行りのアイテムや話題の体験", scores: { communicator: 3, innovator: 1 } },
            { text: "手紙やアルバムで想いを伝える", scores: { communicator: 1, executor: 1 } }
        ]
    },
    {
        id: 4,
        text: "理想の恋愛関係は？",
        options: [
            { text: "お互いに高め合える刺激的な関係", scores: { innovator: 3, analyzer: 1 } },
            { text: "いつも一緒にいて安心できる関係", scores: { executor: 3, communicator: 1 } },
            { text: "言葉にしなくても通じ合える関係", scores: { analyzer: 3, executor: 1 } },
            { text: "友達のように何でも話せる関係", scores: { communicator: 3, innovator: 1 } }
        ]
    },
    {
        id: 5,
        text: "失恋したとき、どうなる？",
        options: [
            { text: "新しい出会いを求めて即行動！", scores: { innovator: 3, communicator: 1 } },
            { text: "仕事や趣味に没頭して忘れる", scores: { executor: 3, analyzer: 1 } },
            { text: "友達に朝まで話を聞いてもらう", scores: { communicator: 3, innovator: 1 } },
            { text: "一人で静かに思い出を整理する", scores: { analyzer: 3, executor: 1 } }
        ]
    }
];
