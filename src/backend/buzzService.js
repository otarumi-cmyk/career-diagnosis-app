// src/backend/buzzService.js
// Service to fetch tweets, filter by likes >= 100, and store them in a JSON file.

const fs = require('fs');
const path = require('path');
const { searchTweets } = require('./apiClient');

const STORAGE_PATH = path.resolve(__dirname, '../../data/buzz_tweets.json');

/**
 * Load existing stored tweets from the JSON file.
 * Returns an array (empty if file does not exist or is invalid).
 */
function loadStoredTweets() {
    try {
        if (fs.existsSync(STORAGE_PATH)) {
            const raw = fs.readFileSync(STORAGE_PATH, 'utf8');
            const data = JSON.parse(raw);
            return Array.isArray(data) ? data : [];
        }
    } catch (e) {
        console.warn('Failed to read existing buzz tweets, starting fresh:', e.message);
    }
    return [];
}

/**
 * Save the given array of tweets to the JSON storage file.
 * Overwrites the entire file.
 */
function saveTweets(tweets) {
    try {
        const dir = path.dirname(STORAGE_PATH);
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }
        fs.writeFileSync(STORAGE_PATH, JSON.stringify(tweets, null, 2), 'utf8');
    } catch (e) {
        console.error('Failed to write buzz tweets:', e.message);
        throw e;
    }
}

/**
 * Fetch recent tweets for the given keywords, filter by like count, and store new ones.
 * @param {string[]} keywords - Keywords to search for (e.g., ['SEO', 'AI']).
 * @param {number} minLikes - Minimum number of likes to consider a tweet a "buzz" (default 100).
 * @returns {Promise<number>} Number of new tweets added.
 */
async function fetchAndStoreBuzz(keywords, minLikes = 100) {
    const fetched = await searchTweets(keywords, 100);
    const filtered = fetched.filter(t => t.like_count >= minLikes);

    const stored = loadStoredTweets();
    const storedIds = new Set(stored.map(t => t.id));
    const newTweets = filtered.filter(t => !storedIds.has(t.id));

    if (newTweets.length > 0) {
        const updated = stored.concat(newTweets);
        saveTweets(updated);
    }
    return newTweets.length;
}

module.exports = { fetchAndStoreBuzz, loadStoredTweets, saveTweets };
