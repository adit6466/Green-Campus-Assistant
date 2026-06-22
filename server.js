const express = require('express');
const cors = require('cors');
const path = require('path');
const dotenv = require('dotenv');

// Load environment configurations
dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Route Registrations
const chatRouter = require('./routes/chat');
const wasteRouter = require('./routes/waste');
const energyRouter = require('./routes/energy');
const waterRouter = require('./routes/water');
const reportRouter = require('./routes/report');

app.use('/api/chat', chatRouter);
app.use('/api/waste', wasteRouter);
app.use('/api/energy', energyRouter);
app.use('/api/water', waterRouter);
app.use('/api/report', reportRouter);

// Fallback Route for Single Page Application routing
app.get('*', (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// System Initialization
app.listen(PORT, () => {
    console.log(`===================================================`);
    console.log(` GREEN CAMPUS ASSISTANT SERVER INITIALIZED`);
    console.log(` Running on port: http://localhost:${PORT}`);
    console.log(` Active AI Mode: ${process.env.AI_PROVIDER || 'mock'}`);
    console.log(`===================================================`);
});