// server.js - This is your main server file

// Import required packages
const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
require('dotenv').config(); // This loads your .env file

// Create Express app
const app = express();
const PORT = process.env.PORT || 4000;

// Add security and CORS middleware
app.use(helmet()); // Adds security headers
app.use(cors());   // Allows frontend to connect
app.use(express.json()); // Allows receiving JSON data

// Create your first route - this is what users will see
app.get('/', (req, res) => {
  res.json({
    success: true,
    message: '🎉 Welcome to Alumni Platform Backend!',
    version: '1.0.0',
    timestamp: new Date().toISOString()
  });
});

// Health check route - useful for testing
app.get('/api/health', (req, res) => {
  res.json({
    success: true,
    message: 'Server is running perfectly! 🚀',
    environment: process.env.NODE_ENV,
    port: PORT
  });
});

// Start the server
app.listen(PORT, () => {
  console.log('==========================================');
  console.log('🎉 ALUMNI PLATFORM BACKEND STARTED!');
  console.log('==========================================');
  console.log(`🚀 Server URL: http://localhost:${PORT}`);
  console.log(`🔍 Health Check: http://localhost:${PORT}/api/health`);
  console.log(`🌟 Environment: ${process.env.NODE_ENV}`);
  console.log('==========================================');
});

// Handle any errors
process.on('uncaughtException', (error) => {
  console.error('❌ Uncaught Exception:', error);
  process.exit(1);
});