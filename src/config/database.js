// src/config/database.js - Simple database setup

const fs = require('fs').promises;
const path = require('path');

// Create data folder if it doesn't exist
const dataDir = path.join(__dirname, '..', '..', 'data');

// Simple file-based storage (we'll upgrade to real databases later)
class SimpleDB {
  constructor() {
    this.initStorage();
  }

  async initStorage() {
    try {
      await fs.mkdir(dataDir, { recursive: true });
      console.log('📁 Simple database storage ready');
    } catch (error) {
      console.error('❌ Storage setup failed:', error);
    }
  }

  // Save user data
  async saveUser(userData) {
    const filePath = path.join(dataDir, 'users.json');
    try {
      let users = [];
      try {
        const data = await fs.readFile(filePath, 'utf8');
        users = JSON.parse(data);
      } catch (error) {
        // File doesn't exist yet, start with empty array
        users = [];
      }
      
      users.push({
        ...userData,
        id: Date.now(), // Simple ID generation
        createdAt: new Date().toISOString()
      });
      
      await fs.writeFile(filePath, JSON.stringify(users, null, 2));
      return users[users.length - 1]; // Return the newly created user
    } catch (error) {
      throw new Error('Failed to save user: ' + error.message);
    }
  }

  // Find user by email
  async findUserByEmail(email) {
    const filePath = path.join(dataDir, 'users.json');
    try {
      const data = await fs.readFile(filePath, 'utf8');
      const users = JSON.parse(data);
      return users.find(user => user.email === email);
    } catch (error) {
      return null; // No users file exists yet
    }
  }

  // Get all users (for testing)
  async getAllUsers() {
    const filePath = path.join(dataDir, 'users.json');
    try {
      const data = await fs.readFile(filePath, 'utf8');
      return JSON.parse(data);
    } catch (error) {
      return []; // No users yet
    }
  }
}

// Create a single instance to use throughout the app
const db = new SimpleDB();

module.exports = db;