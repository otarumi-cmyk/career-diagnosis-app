// src/backend/server.js
// Simple Express server exposing an endpoint to retrieve stored buzz tweets

const express = require('express');
const path = require('path');
const { loadStoredTweets } = require('./buzzService');

const app = express();
const PORT = process.env.PORT || 4000;

// CORS headers for local development
app.use((req, res, next) => {
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET');
    next();
});

// Endpoint to get all stored buzz tweets
app.get('/api/buzz', (req, res) => {
    try {
        const tweets = loadStoredTweets();
        res.json({ success: true, data: tweets });
    } catch (e) {
        console.error('Error loading buzz tweets:', e.message);
        res.status(500).json({ success: false, error: e.message });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server running on http://localhost:${PORT}`);
});
