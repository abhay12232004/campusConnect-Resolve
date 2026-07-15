// ============================================================
// config/db.js
// Responsible for ONE thing: opening the connection to MongoDB.
// Called once from server.js when the app boots up.
// ============================================================
import mongoose from "mongoose";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection failed: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
