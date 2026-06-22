const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');

router.post('/', async (req, res) => {
    const { dailyWater, members } = req.body;
    const dataPrompt = `Total input use volume: ${dailyWater} Liters, User cohort base: ${members} individuals.`;
    
    const systemPrompt = "You are an AI Water Conservation Advisor. Analyze this operational baseline data and return strictly a valid stringified JSON payload matching this pattern: {\"score\": 80, \"recommendations\": [\"rec1\", \"rec2\"], \"savings\": \"\"}";
    
    const responseText = await aiService.generateResponse(systemPrompt, dataPrompt);
    try {
        res.json(JSON.parse(responseText));
    } catch (e) {
        res.json({
            score: 70,
            recommendations: ["Check all manual valves for internal fluid bleeding.", "Optimize structural landscape hydration schedules."],
            savings: "1,500 Liters saved per billing run."
        });
    }
});

module.exports = router;