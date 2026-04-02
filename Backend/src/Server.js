require('dotenv').config({ path: '../.env' });
const express = require('express');
const { poolPromise } = require('./config/db');
const userRoutes = require('./routes/userRoutes');
const tradeRoutes = require('./routes/tradeRoutes');
const accountRoutes = require('./routes/accountRoutes');
const cors = require('cors');

const app = express();
app.use(cors({
    origin: '*', // Adjust this to your frontend URL in production for better security
    methods: ['GET', 'POST', 'PUT', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization']
}));

const PORT = process.env.PORT || 5000;

app.use(express.json());
// SQL Connection pool is initialized in Database.js

// Mount routes
app.use('/api/users', userRoutes);
app.use('/api/trades', tradeRoutes);
app.use('/api/accounts', accountRoutes);

app.get('/', (req, res) => {
    res.send('Server is running');
});

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});