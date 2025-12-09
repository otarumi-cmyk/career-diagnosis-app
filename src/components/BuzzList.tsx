// src/components/BuzzList.tsx
// バズツイート一覧を表示するコンポーネント

import { useEffect, useState } from "react";
import "./BuzzList.css";

type Tweet = {
    id: string;
    text: string;
    created_at: string;
    like_count: number;
    retweet_count: number;
    author: {
        username?: string;
        profile_image_url?: string;
    };
};

export const BuzzList = () => {
    const [tweets, setTweets] = useState<Tweet[]>([]);
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchBuzz = async () => {
            try {
                const resp = await fetch("/api/buzz");
                const json = await resp.json();
                if (json.success) {
                    setTweets(json.data);
                } else {
                    setError("バズツイートの取得に失敗しました");
                }
            } catch (e: any) {
                setError(e.message ?? "不明なエラー");
            } finally {
                setLoading(false);
            }
        };
        fetchBuzz();
    }, []);

    if (loading) {
        return <div className="buzz-loading">読み込み中...</div>;
    }

    if (error) {
        return <div className="buzz-error">エラー: {error}</div>;
    }

    if (tweets.length === 0) {
        return <div className="buzz-empty">バズツイートが見つかりませんでした。</div>;
    }

    return (
        <div className="buzz-container">
            <h2 className="buzz-title">🔥 バズツイート（いいね100以上）</h2>
            <div className="buzz-list">
                {tweets
                    .sort((a, b) => b.like_count - a.like_count)
                    .map((t) => (
                        <div key={t.id} className="buzz-card">
                            <div className="buzz-header">
                                {t.author?.profile_image_url && (
                                    <img
                                        src={t.author.profile_image_url}
                                        alt={t.author.username}
                                        className="buzz-avatar"
                                    />
                                )}
                                <span className="buzz-username">
                                    @{t.author?.username ?? "unknown"}
                                </span>
                            </div>
                            <p className="buzz-text">{t.text}</p>
                            <div className="buzz-meta">
                                <span className="buzz-likes">❤️ {t.like_count.toLocaleString()}</span>
                                <span className="buzz-retweets">🔁 {t.retweet_count.toLocaleString()}</span>
                                <a
                                    href={`https://x.com/${t.author?.username ?? ""}/status/${t.id}`}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="buzz-link"
                                >
                                    Xで見る →
                                </a>
                            </div>
                        </div>
                    ))}
            </div>
        </div>
    );
};
