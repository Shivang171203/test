// seed-data.js
// Script to populate the database with sample todos

const mongoose = require('mongoose');
const Todo = require('../models/Todo');
require('dotenv').config();

// Connect to MongoDB
mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/todoapp', {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const db = mongoose.connection;
db.on('error', console.error.bind(console, 'MongoDB connection error:'));
db.once('open', async () => {
  console.log('Connected to MongoDB');
  
  try {
    // Clear existing todos
    await Todo.deleteMany({});
    console.log('Cleared existing todos');
    
    // Sample todos data
    const sampleTodos = [
      {
        title: 'Learn React',
        description: 'Complete the React tutorial and build a small project',
        priority: 'high',
        dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000) // 1 week from now
      },
      {
        title: 'Buy groceries',
        description: 'Milk, eggs, bread, fruits, and vegetables',
        priority: 'medium',
        dueDate: new Date()
      },
      {
        title: 'Call dentist',
        description: 'Schedule a checkup appointment',
        priority: 'low'
      },
      {
        title: 'Finish project proposal',
        description: 'Complete and submit the project proposal document',
        priority: 'high',
        dueDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000) // 3 days from now
      },
      {
        title: 'Exercise',
        description: 'Go for a 30-minute run',
        priority: 'medium'
      }
    ];
    
    // Insert sample todos
    await Todo.insertMany(sampleTodos);
    console.log('Sample todos inserted successfully');
  } catch (err) {
    console.error('Error seeding data:', err);
  } finally {
    mongoose.connection.close();
  }
});