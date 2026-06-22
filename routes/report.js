const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');

router.post('/', async (req, res) => {
    const { scores, configurationContext } = req.body;
    
    const contextStr = `Global Scores Summary: ${JSON.stringify(scores)}. Details: ${JSON.stringify(configurationContext)}`;
    const systemPrompt = "You are an Expert Corporate Sustainability Auditor. Synthesize a comprehensive executive institutional evaluation. Output text using clean, readable bullet points containing explicit sections: Strengths, Weaknesses, Core Recommendations, and Environmental Impact Projections.";
    
    const responseText = await aiService.generateResponse(systemPrompt, contextStr);
    res.json({ report: responseText, generatedAt: new Date().toLocaleDateString() });
});

module.exports = router;