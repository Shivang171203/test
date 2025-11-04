const express = require('express');
const router = express.Router();
const Todo = require('../models/Todo');

// GET all todos with optional filtering
router.get('/', async (req, res) => {
  try {
    const { completed, priority, search } = req.query;
    let filter = {};
    
    // Apply filters if provided
    if (completed !== undefined) {
      filter.completed = completed === 'true';
    }
    
    if (priority) {
      filter.priority = priority;
    }
    
    if (search) {
      filter.$or = [
        { title: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } }
      ];
    }
    
    const todos = await Todo.find(filter).sort({ createdAt: -1 });
    res.json(todos);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// GET a single todo
router.get('/:id', getTodo, (req, res) => {
  res.json(res.todo);
});

// CREATE a todo
router.post('/', async (req, res) => {
  const todo = new Todo({
    title: req.body.title,
    description: req.body.description,
    priority: req.body.priority,
    dueDate: req.body.dueDate
  });

  try {
    const newTodo = await todo.save();
    res.status(201).json(newTodo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// UPDATE a todo
router.patch('/:id', getTodo, async (req, res) => {
  if (req.body.title != null) {
    res.todo.title = req.body.title;
  }
  
  if (req.body.description != null) {
    res.todo.description = req.body.description;
  }
  
  if (req.body.completed != null) {
    res.todo.completed = req.body.completed;
  }
  
  if (req.body.priority != null) {
    res.todo.priority = req.body.priority;
  }
  
  if (req.body.dueDate != null) {
    res.todo.dueDate = req.body.dueDate;
  }
  
  res.todo.updatedAt = Date.now();
  
  try {
    const updatedTodo = await res.todo.save();
    res.json(updatedTodo);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE a todo
router.delete('/:id', getTodo, async (req, res) => {
  try {
    await res.todo.remove();
    res.json({ message: 'Deleted Todo' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Middleware to get todo by ID
async function getTodo(req, res, next) {
  let todo;
  try {
    todo = await Todo.findById(req.params.id);
    if (todo == null) {
      return res.status(404).json({ message: 'Cannot find todo' });
    }
  } catch (err) {
    return res.status(500).json({ message: err.message });
  }

  res.todo = todo;
  next();
}

module.exports = router;