const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const app = express();
app.use(express.json());
app.use(cors());

// Import routes
const scannerRoutes = require('./routes/scanner');
app.use('/api', scannerRoutes);

app.get('/api/health', (req, res) => {
    res.json({ status: 'SecurDev Backend is running!' });
});

// Serve the built React frontend from the same Render web service.
const frontendDistPath = path.join(__dirname, '..', 'frontend', 'dist');
app.use(express.static(frontendDistPath));

// Let React handle browser routes while keeping API paths on the backend.
app.use((req, res, next) => {
    if (req.method === 'GET' && !req.path.startsWith('/api')) {
        return res.sendFile(path.join(frontendDistPath, 'index.html'));
    }
    next();
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
