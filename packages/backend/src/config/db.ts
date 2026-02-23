import mongoose from 'mongoose';

const connectDB = async () => {
  const options = {
    maxPoolSize: 10,
    serverSelectionTimeoutMS: 5000,
    socketTimeoutMS: 45000,
  };

  const dbUri = process.env.MONGODB_URI || process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/deepvibe_drive';

  const connect = async () => {
    try {
      const conn = await mongoose.connect(dbUri, options);
      console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error: any) {
      console.error(`MongoDB Connection Error: ${error.message}`);
      console.log('Retrying in 5 seconds...');
      setTimeout(connect, 5000);
    }
  };

  await connect();
};

export default connectDB;
