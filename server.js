// server.js
// Importing required modules
const express = require('express');
// Initialize express app
const app = express();
// Load environment variables
require('dotenv').config();

// Connect to Database
const connectDB = require('./config/connectDB');
// Import User model to ensure it's registered
const User = require('./models/User');
connectDB();
// Middleware
app.use(express.json());
// Routes
// test route
app.get('/test', (req, res) => {
    res.send('Welcome to the Home Page');
});
// Importing and using user routes



app.use('/api/users', require('./routes/user.route'));










// Server Listening
const port = process.env.PORT;
app.listen(port, (err) => {
    err 
    ? console.log(err) 
    : console.log(`👌Server is running on port ${port}`);
});