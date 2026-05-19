import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

const connectDB = async () => {
  try {
    const mongoURI = process.env.MONGO_URI || 'mongodb://localhost:27017/smartleads';
    await mongoose.connect(mongoURI);
  } catch (error) {
    process.exit(1);
  }
};

export default connectDB;
