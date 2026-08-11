import mongoose from "mongoose";
import configENV from "./env.js";

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(configENV.MONGO_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Error connecting to MongoDB: ${error.message}`);
    process.exit(1);
  }
};

export default connectDB;
