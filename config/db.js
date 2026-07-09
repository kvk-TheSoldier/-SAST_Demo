const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const connString = process.env.MONGODB_URI;
    if (!connString) {
      console.error('Error: MONGODB_URI is not defined in environment variables.');
      process.exit(1);
    }
    await mongoose.connect(connString);
    console.log('MongoDB Connected successfully.');
  } catch (err) {
    console.error(`Database connection error: ${err.message}`);
    process.exit(1);
  }
};

module.exports = connectDB;
