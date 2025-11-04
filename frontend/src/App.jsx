import { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

const API_BASE_URL = '/api/todos';

function App() {
    const [todos, setTodos] = useState([]);
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [priority, setPriority] = useState('medium');
    const [dueDate, setDueDate] = useState('');
    const [editingId, setEditingId] = useState(null);
    const [editTitle, setEditTitle] = useState('');
    const [editDescription, setEditDescription] = useState('');
    const [editPriority, setEditPriority] = useState('medium');
    const [editDueDate, setEditDueDate] = useState('');
    // Filter states
    const [filter, setFilter] = useState('all'); // all, active, completed
    const [priorityFilter, setPriorityFilter] = useState('all'); // all, low, medium, high
    const [searchQuery, setSearchQuery] = useState('');

    // Fetch all todos with filters
    const fetchTodos = async () => {
        try {
            const params = {};

            // Add filters to params if they are set
            if (filter !== 'all') {
                params.completed = filter === 'completed';
            }

            if (priorityFilter !== 'all') {
                params.priority = priorityFilter;
            }

            if (searchQuery) {
                params.search = searchQuery;
            }

            const response = await axios.get(API_BASE_URL, { params });
            setTodos(response.data);
        } catch (error) {
            console.error('Error fetching todos:', error);
        }
    };

    // Create a new todo
    const createTodo = async (e) => {
        e.preventDefault();
        try {
            const newTodo = {
                title,
                description,
                priority,
                dueDate: dueDate || null
            };
            await axios.post(API_BASE_URL, newTodo);
            setTitle('');
            setDescription('');
            setPriority('medium');
            setDueDate('');
            fetchTodos(); // Refresh the list
        } catch (error) {
            console.error('Error creating todo:', error);
        }
    };

    // Update a todo
    const updateTodo = async (id) => {
        try {
            const updatedTodo = {
                title: editTitle,
                description: editDescription,
                priority: editPriority,
                dueDate: editDueDate || null
            };
            await axios.patch(`${API_BASE_URL}/${id}`, updatedTodo);
            setEditingId(null);
            fetchTodos(); // Refresh the list
        } catch (error) {
            console.error('Error updating todo:', error);
        }
    };

    // Delete a todo
    const deleteTodo = async (id) => {
        try {
            await axios.delete(`${API_BASE_URL}/${id}`);
            fetchTodos(); // Refresh the list
        } catch (error) {
            console.error('Error deleting todo:', error);
        }
    };

    // Toggle todo completion
    const toggleComplete = async (id, completed) => {
        try {
            await axios.patch(`${API_BASE_URL}/${id}`, { completed: !completed });
            fetchTodos(); // Refresh the list
        } catch (error) {
            console.error('Error toggling todo:', error);
        }
    };

    // Start editing a todo
    const startEditing = (todo) => {
        setEditingId(todo._id);
        setEditTitle(todo.title);
        setEditDescription(todo.description);
        setEditPriority(todo.priority);
        setEditDueDate(todo.dueDate ? todo.dueDate.split('T')[0] : '');
    };

    // Cancel editing
    const cancelEditing = () => {
        setEditingId(null);
    };

    // Reset all filters
    const resetFilters = () => {
        setFilter('all');
        setPriorityFilter('all');
        setSearchQuery('');
    };

    // Load todos on component mount and when filters change
    useEffect(() => {
        fetchTodos();
    }, [filter, priorityFilter, searchQuery]);

    // Priority badge component
    const PriorityBadge = ({ priority }) => {
        const priorityClasses = {
            high: 'priority-high',
            medium: 'priority-medium',
            low: 'priority-low'
        };

        return (
            <span className={`priority-badge ${priorityClasses[priority]}`}>
                {priority}
            </span>
        );
    };

    return (
        <div className="app">
            <header className="app-header">
                <h1>Modern Todo App</h1>
            </header>

            <main className="app-main">
                {/* Add Todo Form */}
                <section className="add-todo-section">
                    <h2>Add New Todo</h2>
                    <form onSubmit={createTodo} className="todo-form">
                        <div className="form-group">
                            <input
                                type="text"
                                placeholder="Title"
                                value={title}
                                onChange={(e) => setTitle(e.target.value)}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <textarea
                                placeholder="Description"
                                value={description}
                                onChange={(e) => setDescription(e.target.value)}
                            />
                        </div>

                        <div className="form-row">
                            <div className="form-group">
                                <label>Priority:</label>
                                <select
                                    value={priority}
                                    onChange={(e) => setPriority(e.target.value)}
                                >
                                    <option value="low">Low</option>
                                    <option value="medium">Medium</option>
                                    <option value="high">High</option>
                                </select>
                            </div>

                            <div className="form-group">
                                <label>Due Date:</label>
                                <input
                                    type="date"
                                    value={dueDate}
                                    onChange={(e) => setDueDate(e.target.value)}
                                />
                            </div>
                        </div>

                        <button type="submit" className="btn btn-primary">
                            Add Todo
                        </button>
                    </form>
                </section>

                {/* Filter Section */}
                <section className="filter-section">
                    <h2>Filter Todos</h2>
                    <div className="filters">
                        <div className="filter-group">
                            <label>Status:</label>
                            <select
                                value={filter}
                                onChange={(e) => setFilter(e.target.value)}
                            >
                                <option value="all">All</option>
                                <option value="active">Active</option>
                                <option value="completed">Completed</option>
                            </select>
                        </div>

                        <div className="filter-group">
                            <label>Priority:</label>
                            <select
                                value={priorityFilter}
                                onChange={(e) => setPriorityFilter(e.target.value)}
                            >
                                <option value="all">All</option>
                                <option value="high">High</option>
                                <option value="medium">Medium</option>
                                <option value="low">Low</option>
                            </select>
                        </div>

                        <div className="filter-group">
                            <label>Search:</label>
                            <input
                                type="text"
                                placeholder="Search todos..."
                                value={searchQuery}
                                onChange={(e) => setSearchQuery(e.target.value)}
                            />
                        </div>

                        <div className="filter-group">
                            <label>&nbsp;</label>
                            <button
                                onClick={resetFilters}
                                className="btn btn-secondary"
                            >
                                Reset Filters
                            </button>
                        </div>
                    </div>
                </section>

                {/* Todo List */}
                <section className="todo-list-section">
                    <h2>Your Todos</h2>
                    {todos.length === 0 ? (
                        <p className="no-todos">No todos found matching your filters.</p>
                    ) : (
                        <ul className="todo-list">
                            {todos.map((todo) => (
                                <li
                                    key={todo._id}
                                    className={`todo-item ${todo.completed ? 'completed' : ''}`}
                                >
                                    {editingId === todo._id ? (
                                        // Edit Mode
                                        <div className="todo-edit-form">
                                            <div className="form-group">
                                                <input
                                                    type="text"
                                                    value={editTitle}
                                                    onChange={(e) => setEditTitle(e.target.value)}
                                                    required
                                                />
                                            </div>

                                            <div className="form-group">
                                                <textarea
                                                    value={editDescription}
                                                    onChange={(e) => setEditDescription(e.target.value)}
                                                />
                                            </div>

                                            <div className="form-row">
                                                <div className="form-group">
                                                    <label>Priority:</label>
                                                    <select
                                                        value={editPriority}
                                                        onChange={(e) => setEditPriority(e.target.value)}
                                                    >
                                                        <option value="low">Low</option>
                                                        <option value="medium">Medium</option>
                                                        <option value="high">High</option>
                                                    </select>
                                                </div>

                                                <div className="form-group">
                                                    <label>Due Date:</label>
                                                    <input
                                                        type="date"
                                                        value={editDueDate}
                                                        onChange={(e) => setEditDueDate(e.target.value)}
                                                    />
                                                </div>
                                            </div>

                                            <div className="todo-actions">
                                                <button
                                                    onClick={() => updateTodo(todo._id)}
                                                    className="btn btn-success"
                                                >
                                                    Save
                                                </button>
                                                <button
                                                    onClick={cancelEditing}
                                                    className="btn btn-secondary"
                                                >
                                                    Cancel
                                                </button>
                                            </div>
                                        </div>
                                    ) : (
                                        // View Mode
                                        <>
                                            <div className="todo-content">
                                                <h3>{todo.title}</h3>
                                                <p>{todo.description}</p>
                                                <div className="todo-meta">
                                                    <PriorityBadge priority={todo.priority} />
                                                    {todo.dueDate && (
                                                        <span className="due-date">
                                                            Due: {new Date(todo.dueDate).toLocaleDateString()}
                                                        </span>
                                                    )}
                                                    <span className="created-at">
                                                        Created: {new Date(todo.createdAt).toLocaleDateString()}
                                                    </span>
                                                </div>
                                            </div>

                                            <div className="todo-actions">
                                                <button
                                                    onClick={() => toggleComplete(todo._id, todo.completed)}
                                                    className={`btn ${todo.completed ? 'btn-warning' : 'btn-success'}`}
                                                >
                                                    {todo.completed ? 'Mark Incomplete' : 'Mark Complete'}
                                                </button>
                                                <button
                                                    onClick={() => startEditing(todo)}
                                                    className="btn btn-primary"
                                                >
                                                    Edit
                                                </button>
                                                <button
                                                    onClick={() => deleteTodo(todo._id)}
                                                    className="btn btn-danger"
                                                >
                                                    Delete
                                                </button>
                                            </div>
                                        </>
                                    )}
                                </li>
                            ))}
                        </ul>
                    )}
                </section>
            </main>
        </div>
    );
}

export default App;