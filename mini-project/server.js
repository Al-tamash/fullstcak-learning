import express from 'express';
import dotenv from 'dotenv';
import connectDB from './db.js';

import noteRoutes from './routes/noteRoutes.js';
import authRoutes from './routes/authRoutes.js'; // Import auth routes

// Load environment variables
dotenv.config();

// Connect to MongoDB
connectDB();

// Initialize Express
const app = express();

// Middleware
app.use(express.json());

// --- ROUTES ---
// Login/Register goes here
app.use('/api/auth', authRoutes);

// Private notes go here
app.use('/api/notes', noteRoutes);

// --- START SERVER ---
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log(`🚀 Server is running live on http://localhost:${PORT}`);
});
