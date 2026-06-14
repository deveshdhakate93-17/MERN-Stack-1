const mongoose = require('mongoose');
const logger = require('../middleware/logger');

const connectDB = async () => {
  // Safe Fallback: Uses your environment variable, or defaults to local MongoDB if undefined
  const dbUri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/inventory';

  try {
    mongoose.set('strictQuery', true);

    // Connect using the validated connection string
    const conn = await mongoose.connect(dbUri);

    logger.info(`🚀 MongoDB Connected Successfully: ${conn.connection.host}`);

    // Runtime event listener subscriptions
    mongoose.connection.on('error', (err) => {
      logger.error(`MongoDB connection error: ${err.message}`);
    });

    mongoose.connection.on('disconnected', () => {
      logger.warn('MongoDB disconnected. Attempting reconnection...');
    });

    mongoose.connection.on('reconnected', () => {
      logger.info('MongoDB reconnected successfully');
    });
  } catch (error) {
    logger.error(`❌ MongoDB connection failed: ${error.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;