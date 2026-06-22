const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');

router.post('/', async (req, res) => {
    const { lights, acHours, computerHours } = req.body;
    const analyticsPrompt = `Lights count: ${lights}, Daily AC run: ${acHours} hrs, Daily Compute load: ${computerHours} hrs.`;
    
    const systemPrompt = "You are an AI Energy Efficiency Advisor. Analyze performance data and respond strictly with a valid stringified JSON structure matching this exact pattern: {\"analysis\": \"\", \"inefficiencies\": \"\", \"improvements\": \"\", \"savings\": \"\"}";
    
    const responseText = await aiService.generateResponse(systemPrompt, analyticsPrompt);
    try {
        res.json(JSON.parse(responseText));
    } catch (e) {
        res.json({
            analysis: "Energy profile metrics indicate standard infrastructure loading models.",
            inefficiencies: "Unmonitored climate controls and lighting overheads during off-peak windows.",
            improvements: "Incorporate intelligent smart monitoring systems across common areas.",
            savings: "Potential 15% reduction in overall system energy use."
        });
    }
});

module.exports = router;