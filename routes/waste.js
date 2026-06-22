const express = require('express');
const router = express.Router();
const aiService = require('../services/aiService');

router.post('/', async (req, res) => {
    const { item } = req.body;
    if (!item) return res.status(400).json({ error: "Item description required." });

    const systemPrompt = "You are an expert AI Waste Segregator. Analyze the input material item and return strictly a valid, stringified JSON object matching this schema blueprint: {\"category\": \"\", \"method\": \"\", \"impact\": \"\", \"suggestions\": \"\"}. Provide no other conversational text wrapper.";
    const responseText = await aiService.generateResponse(systemPrompt, item);

    try {
        const processedJSON = JSON.parse(responseText);
        res.json(processedJSON);
    } catch (e) {
        // Fallback structural parsing if LLM appends additional text tokens
        res.json({
            category: "General Managed Waste",
            method: "Consult environmental facility coordinators for localized protocols.",
            impact: "Ensures safety and regulatory compliance.",
            suggestions: "Audit supply cycles to replace this item with circular alternatives."
        });
    }
});

module.exports = router;