# Modern Todo Web Application

A full-stack Todo application built with the MERN stack (MongoDB, Express, React, Node.js) with modern features and functionality.

## Features

- Create, Read, Update, and Delete (CRUD) todos
- Mark todos as complete/incomplete
- Set priority levels (low, medium, high)
- Add due dates to todos
- Filter todos by status and priority
- Search todos by title or description
- Responsive design for all devices
- Modern UI with smooth interactions
- Dark mode support

## Tech Stack

- **Frontend**: React, Vite, Axios
- **Backend**: Node.js, Express
- **Database**: MongoDB with Mongoose
- **Styling**: CSS3 with responsive design

## Project Structure

```
.
├── backend/
│   ├── models/
│   │   └── Todo.js
│   ├── routes/
│   │   └── todos.js
│   ├── scripts/
│   │   ├── create-indexes.js
│   │   ├── seed-data.js
│   │   └── test-api.js
│   ├── server.js
│   ├── .env
│   └── package.json
└── frontend/
    ├── src/
    │   ├── App.jsx
    │   ├── App.css
    │   ├── main.jsx
    │   └── index.css
    ├── index.html
    ├── vite.config.js
    └── package.json
```

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm run install-all
   ```

### Running the Application

1. Start MongoDB service on your system
2. Run the application:
   ```bash
   npm run dev
   ```

The application will be available at:

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

- `GET /api/todos` - Get all todos (with optional filtering)
- `GET /api/todos/:id` - Get a specific todo
- `POST /api/todos` - Create a new todo
- `PATCH /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

## Filtering and Search

The GET /api/todos endpoint supports query parameters:

- `completed` - Filter by completion status (true/false)
- `priority` - Filter by priority level (low/medium/high)
- `search` - Search in title or description

Example:

```
GET /api/todos?completed=false&priority=high&search=project
```

## Development

See [DEVELOPMENT.md](DEVELOPMENT.md) for detailed development instructions, including:

- MongoDB installation guides
- Running frontend and backend separately
- Useful scripts for database management
- API testing

## Project Documentation

- [FEATURES.md](FEATURES.md) - Complete list of application features
- [ARCHITECTURE.md](ARCHITECTURE.md) - Application architecture diagram
- [FILE_STRUCTURE.md](FILE_STRUCTURE.md) - Detailed file structure diagram
- [PROJECT_SUMMARY.md](PROJECT_SUMMARY.md) - Comprehensive project overview

## Future Enhancements

- User authentication and authorization
- Categories/tags for todos
- Recurring todos
- Data export/import functionality
- Keyboard shortcuts
- Offline support with service workers
- Mobile app version with React Native
