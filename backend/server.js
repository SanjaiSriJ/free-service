const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const serviceRoutes = require('./routes/serviceRoutes');
const bookingRoutes = require('./routes/bookingRoutes');
const authRoutes = require('./routes/authRoutes');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/services', serviceRoutes);
app.use('/api/bookings', bookingRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/users', require('./routes/userRoutes'));
app.use('/api/applications', require('./routes/applicationRoutes')); // Added application routes

// Database Connection
const startServer = async () => {
    try {
        let uri = process.env.MONGODB_URI;
        let isMemoryDB = false;

        // Automatically use In-Memory DB for zero-configuration setup during project reviews
        if (uri.includes('127.0.0.1') || uri.includes('localhost')) {
            const { MongoMemoryServer } = require('mongodb-memory-server');
            const mongoServer = await MongoMemoryServer.create();
            uri = mongoServer.getUri();
            isMemoryDB = true;
            console.log('Started local In-Memory MongoDB automatically!');
        }

        await mongoose.connect(uri);
        console.log('Connected to MongoDB successfully!');

        // Run the seed script to auto-populate data for the dashboard
        if (isMemoryDB) {
            const runSeed = require('./seed');
            await runSeed();
        }

        app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
    } catch (err) {
        console.error('MongoDB connection error:', err);
    }
};

startServer();
