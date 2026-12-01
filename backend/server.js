const express = require('express');
const cors = require('cors');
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

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));