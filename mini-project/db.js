import mongoose from 'mongoose';
import dotenv from 'dotenv';

// Load variables from the .env file
dotenv.config();

const connectDB = async () => {
    try {
        // Attempt to connect to the database using the string in .env
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`❌ Error connecting to MongoDB: ${error.message}`);
        
        // If it fails (like because the URI is fake), close the application
        process.exit(1);
    }
};

export default connectDB;
