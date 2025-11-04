// create-indexes.js
// Script to create MongoDB indexes for better performance

const mongoose = require('mongoose');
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
  
  // Create indexes for better query performance
  try {
    const todoSchema = new mongoose.Schema({
      title: String,
      description: String,
      completed: Boolean,
      priority: String,
      dueDate: Date,
      createdAt: Date,
      updatedAt: Date
    });
    
    const Todo = mongoose.model('Todo', todoSchema);
    
    // Create indexes
    await Todo.collection.createIndex({ createdAt: -1 });
    await Todo.collection.createIndex({ completed: 1 });
    await Todo.collection.createIndex({ priority: 1 });
    await Todo.collection.createIndex({ dueDate: 1 });
    
    console.log('Indexes created successfully');
  } catch (err) {
    console.error('Error creating indexes:', err);
  } finally {
    mongoose.connection.close();
  }
});