// src/backend/apiClient.js
// Simple X (Twitter) API client for recent tweet search
// Uses bearer token from environment variable X_API_BEARER_TOKEN

const axios = require('axios');
require('dotenv').config();

const BEARER_TOKEN = process.env.X_API_BEARER_TOKEN;
if (!BEARER_TOKEN) {
    console.error('Error: X_API_BEARER_TOKEN not set in environment');
    process.exit(1);
}

const api = axios.create({
    baseURL: 'https://api.twitter.com/2',
    headers: {
        Authorization: `Bearer ${BEARER_TOKEN}`,
    },
});

/**
 * Search recent tweets matching given keywords.
 * @param {string[]} keywords - Array of keywords (e.g., ['SEO', 'AI']).
 * @param {number} maxResults - Max tweets to return (max 100 per request).
 * @returns {Promise<Object[]>} Array of tweet objects with author info and public metrics.
 */
async function searchTweets(keywords, maxResults = 100) {
    const query = keywords.map(k => `"${k}"`).join(' OR ');
    const params = {
        query,
        max_results: Math.min(maxResults, 100), // API limit per request
        'tweet.fields': 'created_at,public_metrics,author_id',
        expansions: 'author_id',
        'user.fields': 'username,profile_image_url',
    };

    try {
        const response = await api.get('/tweets/search/recent', { params });
        const { data, includes } = response.data;
        // Map author info onto tweets
        const usersMap = {};
        if (includes && includes.users) {
            includes.users.forEach(u => {
                usersMap[u.id] = u;
            });
        }
        const tweets = data.map(t => ({
            id: t.id,
            text: t.text,
            created_at: t.created_at,
            like_count: t.public_metrics.like_count,
            retweet_count: t.public_metrics.retweet_count,
            reply_count: t.public_metrics.reply_count,
            quote_count: t.public_metrics.quote_count,
            author: usersMap[t.author_id] || {},
        }));
        return tweets;
    } catch (err) {
        console.error('Error fetching tweets:', err.response ? err.response.data : err.message);
        throw err;
    }
}

module.exports = { searchTweets };
