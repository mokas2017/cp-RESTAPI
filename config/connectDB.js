// config/connectDB.js
const mongoose = require('mongoose');
// Function to connect to MongoDB
const connectDB = async () => {
  const uri = process.env.MONGO_URI;
  if (!uri) {
    console.error('MONGO_URI is missing. Set it before starting the server.');
    process.exit(1);
  }
  try {
    await mongoose.connect(uri, {
      // useNewUrlParser: true,
      // useUnifiedTopology: true,
    });
    console.log('Connected to MongoDB');
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
    process.exit(1);
  }
};
// Export the connectDB function
module.exports = connectDB;