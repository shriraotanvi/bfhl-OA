const express = require('express');
const cors = require('cors');
const bfhlRoutes = require('./routes/bfhlRoutes');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/', bfhlRoutes);

// Health check
app.get('/', (req, res) => {
    res.send('Bajaj Technical Evaluation Backend is running.');
});

module.exports = app;
