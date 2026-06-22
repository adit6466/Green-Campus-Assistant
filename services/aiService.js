const dotenv = require('dotenv');
dotenv.config();

class AIService {
    constructor() {
        this.provider = process.env.AI_PROVIDER || 'mock';
    }

    /**
     * Core orchestrator method to forward prompts to selected AI LLM API
     */
    async generateResponse(systemPrompt, userPrompt) {
        try {
            if (this.provider === 'ibm') {
                return await this.callIBMGranite(systemPrompt, userPrompt);
            } else if (this.provider === 'openai') {
                return await this.callOpenAI(systemPrompt, userPrompt);
            } else {
                return this.generateMockResponse(systemPrompt, userPrompt);
            }
        } catch (error) {
            console.error("AI Service Execution Error:", error);
            return this.generateMockResponse(systemPrompt, userPrompt); // Deterministic fallback
        }
    }

    async callIBMGranite(systemPrompt, userPrompt) {
        // Implementation for IBM Watsonx AI API endpoint using native fetch
        const apiKey = process.env.IBM_WATSONX_API_KEY;
        const projectId = process.env.IBM_WATSONX_PROJECT_ID;
        
        // Step 1: Generate dynamic IAM access token
        const tokenResponse = await fetch('https://iam.cloud.ibm.com/identity/token', {
            method: 'POST',
            headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
            body: `grant_type=urn:ibm:params:oauth:grant-type:apikey&apikey=${apiKey}`
        });
        const tokenData = await tokenResponse.json();
        const token = tokenData.access_token;

        // Step 2: Query Watsonx text generation API (Granite 13b model archetype)
        const targetUrl = 'https://us-south.ml.cloud.ibm.com/ml/v4/deployments/generation/text?version=2023-05-29';
        const payload = {
            model_id: "ibm/granite-13b-instruct-v2",
            input: `<header> ${systemPrompt} </header>\n\nInput: ${userPrompt}\n\nOutput:`,
            parameters: {
                decoding_method: "greedy",
                max_new_tokens: 800,
                min_new_tokens: 1,
                repetition_penalty: 1.05
            },
            project_id: projectId
        };

        const aiResponse = await fetch(targetUrl, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            },
            body: JSON.stringify(payload)
        });

        const data = await aiResponse.json();
        return data.results[0].generated_text.trim();
    }

    async callOpenAI(systemPrompt, userPrompt) {
        const apiKey = process.env.OPENAI_API_KEY;
        const response = await fetch('https://api.openai.com/v1/chat/completions', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${apiKey}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                model: "gpt-4o-mini",
                messages: [
                    { role: "system", content: systemPrompt },
                    { role: "user", content: userPrompt }
                ],
                temperature: 0.3
            })
        });
        const data = await response.json();
        return data.choices[0].message.content.trim();
    }

    generateMockResponse(systemPrompt, userPrompt) {
        const promptLower = userPrompt.toLowerCase();
        
        // Feature 1: Chatbot Rules
        if (systemPrompt.includes("Sustainability Chatbot")) {
            if (promptLower.includes("electricity") || promptLower.includes("energy")) {
                return "💡 To reduce campus energy use: 1) Deploy smart motion sensors in auditoriums and lecture halls. 2) Switch to premium high-efficiency LED infrastructure. 3) Configure computers to hibernate automatically after 10 minutes of non-use.";
            }
            if (promptLower.includes("water") || promptLower.includes("leak")) {
                return "💧 Water Conservation Protocols: 1) Establish a greywater filtration system for campus gardens. 2) Report faulty push-flush valves immediately. 3) Design sub-surface rainwater harvesting structures near campus field perimeters.";
            }
            if (promptLower.includes("recycle") || promptLower.includes("plastic")) {
                return "♻️ Waste Protocols: 1) Practice strict point-of-source multi-bin classification. 2) Partner with audited e-waste recyclers for laboratory updates. 3) Set up a mechanical shredder to upcycle plastic filaments from 3D printing labs.";
            }
            return "🌱 Hello! As your Green Campus Assistant, I can help optimize your facility for sustainability. Ask me about energy audits, dynamic water harvesting systems, sorting protocols, or circular economy designs.";
        }

        // Feature 2: Waste Advisor Rules
        if (systemPrompt.includes("Waste Segregator")) {
            if (promptLower.includes("bottle") || promptLower.includes("plastic")) {
                return JSON.stringify({
                    category: "Recyclable (Dry Waste)",
                    method: "Wash out contents, collapse structure to save space, and place into the Blue Recycling Bin.",
                    impact: "Reduces landfill accumulation and prevents toxic microplastic runoffs into local water tables.",
                    suggestions: "Upcycle for hydroponic research setups or send to licensed mechanical PET flake manufacturers."
                });
            }
            if (promptLower.includes("battery") || promptLower.includes("electronic")) {
                return JSON.stringify({
                    category: "Hazardous E-Waste",
                    method: "Wrap contacts in electrical tape and drop off at the designated specialized E-Waste kiosk.",
                    impact: "Prevents heavy metals like Lithium, Cadmium, and Lead from contaminating local soil ecosystems.",
                    suggestions: "Coordinate with tech hardware departments for systematic certified components recovery extraction."
                });
            }
            return JSON.stringify({
                category: "Organic / Biodegradable Waste",
                method: "Deposit directly into the green composting bin without any non-compostable containment bags.",
                impact: "Methane extraction suppression and organic soil layer enrichment.",
                suggestions: "Redirect to the campus aerobic vermicomposting center to generate premium natural landscape fertilizers."
            });
        }

        // Feature 3: Energy Advisor Rules
        if (systemPrompt.includes("Energy Advisor")) {
            return JSON.stringify({
                analysis: "Your configuration indicates heavy operational runtime for cooling and processing electronics.",
                inefficiencies: "Extended operating windows without dynamic sensor tracking across infrastructure loops.",
                improvements: "Incorporate program-linked smart-plugs to sever auxiliary current draws outside of class schedules.",
                savings: "Estimated savings of 18-24% on monthly institutional utility overheads."
            });
        }

        // Feature 4: Water Advisor Rules
        if (systemPrompt.includes("Water Advisor")) {
            return JSON.stringify({
                score: 74,
                recommendations: ["Implement aerators across all common washbasin spouts.", "Deploy automated soil-moisture sensor arrays for field irrigation loops."],
                savings: "Estimated savings of 3,400 Gallons / Month relative to basic static configurations."
            });
        }

        // Feature 5: Global Analysis
        return "Comprehensive System Review: Your metrics show healthy operational baselines, with optimization potential in automation integration and localized sorting protocols. Enhancing these areas aligns your campus directly with SDGs 6, 7, 12, and 13.";
    }
}

module.exports = new AIService();