// Connect with Database

import e from 'express';
import mongoose from 'mongoose';

const connectDB = async () => {
    try {
        console.log(process.env.MONGODB_URI);
        console.log("⌛ MongoDB Connection Attempt, please wait...");
        const conn = await mongoose.connect(process.env.MONGODB_URI);
        console.log("✅ MongoDB Connected");
    } catch (error) {
        console.error("❌ MongoDB Connection Failed:", error.message);
        process.exit(1);
    }
}

export default connectDB;