const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');

router.post('/', async (req, res) => {
    const { message } = req.body;
    if (!message) {
        return res.status(400).json({ error: "Message input content is missing." });
    }

    const systemPrompt = "You are the Green Campus Assistant, an expert AI Sustainability Chatbot specialized in institutional decarbonization, environmental engineering, and helping universities fulfill UN SDGs (6, 7, 12, 13). Provide precise actionable strategies.";
    const reply = await aiService.generateResponse(systemPrompt, message);
    
    res.json({
        response: reply,
        timestamp: new Date().toISOString()
    });
});

module.exports = router;