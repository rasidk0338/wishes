import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    // Validate connection string format
    if (!process.env.MONGODB_URI || 
        !process.env.MONGODB_URI.startsWith('mongodb://') && 
        !process.env.MONGODB_URI.startsWith('mongodb+srv://')) {
      throw new Error('Invalid MongoDB URI format');
    }
    
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.log(`MongoDB not connected: ${error.message}`);
    console.log(`Running in demo mode - wishes will not be saved`);
    // Don't exit process, allow demo mode
  }
};

export default connectDB;
