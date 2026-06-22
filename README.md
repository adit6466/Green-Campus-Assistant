# Green Campus Assistant

An AI-Powered Sustainability Advisor for Educational Institutions, developed for IBM SkillsBuild & AICTE.

## Project Overview

Green Campus Assistant is an intelligent web platform designed to help educational institutions monitor, report, and improve their sustainability metrics. By leveraging AI, it provides actionable insights across key areas such as Waste Management, Energy Consumption, and Water Usage, aligning with global climate action goals (SDGs).

## Features

- **AI Chat Advisor**: Ask questions and get intelligent sustainability recommendations.
- **Waste Management**: Track recycling, composting, and landfill metrics.
- **Energy Tracking**: Monitor electricity usage and get optimization tips.
- **Water Conservation**: Log water usage and identify leakages or savings.
- **Sustainability Reporting**: Generate comprehensive reports on campus initiatives.

## Folder Structure

```
├── .env                # Environment variables configuration
├── .gitignore          # Ignored files for Git
├── package.json        # Project metadata and dependencies
├── server.js           # Express backend entry point
├── vercel.json         # Vercel deployment configuration
├── public/             # Static frontend files (HTML, CSS, JS)
├── routes/             # Express API routes (chat, waste, energy, water, report)
└── services/           # Backend services (AI integration, logic)
```

## Installation Instructions

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```
2. Navigate to the project directory:
   ```bash
   cd green-campus-assistant
   ```
3. Install dependencies:
   ```bash
   npm install
   ```
4. Set up environment variables:
   - Copy or create a `.env` file based on the required variables (see below).

## Environment Variables

The project requires the following environment variables in a `.env` file:
- `PORT` (Default: 5000)
- `AI_PROVIDER` (mock | ibm | openai)
- `IBM_WATSONX_API_KEY`
- `IBM_WATSONX_PROJECT_ID`
- `OPENAI_API_KEY`

## Deployment Instructions

This project is configured for deployment on **Vercel** using Serverless Functions.

1. Ensure you have the Vercel CLI installed (`npm i -g vercel`).
2. Run the deployment command:
   ```bash
   vercel --prod
   ```
3. Follow the prompts to deploy to Vercel.

You can also connect your GitHub repository directly to Vercel via the Vercel Dashboard for automated deployments on push.
