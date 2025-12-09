// src/backend/scheduler.js
// Periodic job to fetch buzz tweets every hour using node-cron

const cron = require('node-cron');
const { fetchAndStoreBuzz } = require('./buzzService');

// Keywords to search for – can be extended later via config
const KEYWORDS = ['SEO', 'AI'];
const MIN_LIKES = 100; // threshold for buzz

// Schedule: run at minute 0 of every hour
cron.schedule('0 * * * *', async () => {
    console.log(`[Scheduler] Running fetch at ${new Date().toISOString()}`);
    try {
        const added = await fetchAndStoreBuzz(KEYWORDS, MIN_LIKES);
        console.log(`[Scheduler] Added ${added} new buzz tweets.`);
    } catch (e) {
        console.error('[Scheduler] Error during fetch:', e.message);
    }
});

console.log('Scheduler initialized – fetching buzz tweets every hour.');
