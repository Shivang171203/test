# Development Guide

## Prerequisites

Before running the application, you need to have the following installed:

1. Node.js (v14 or higher)
2. MongoDB (v4.4 or higher)

### Installing MongoDB

#### Windows:

1. Download MongoDB Community Server from [mongodb.com](https://www.mongodb.com/try/download/community)
2. Run the installer and follow the installation wizard
3. Add MongoDB to your system PATH
4. Start MongoDB service:
   ```bash
   net start MongoDB
   ```

#### macOS (with Homebrew):

```bash
brew tap mongodb/brew
brew install mongodb-community
brew services start mongodb-community
```

#### Linux (Ubuntu):

```bash
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt-get update
sudo apt-get install -y mongodb-org
sudo systemctl start mongod
```

## Running the Application

### Option 1: Run frontend and backend separately

1. Start the backend server:

   ```bash
   cd backend
   npm run dev
   ```

2. Start the frontend development server:
   ```bash
   cd frontend
   npm run dev
   ```

### Option 2: Run both concurrently (from root directory)

```bash
npm run dev
```

## Accessing the Application

- Frontend: http://localhost:3000
- Backend API: http://localhost:5000

## API Endpoints

- `GET /api/todos` - Get all todos
- `GET /api/todos/:id` - Get a specific todo
- `POST /api/todos` - Create a new todo
- `PATCH /api/todos/:id` - Update a todo
- `DELETE /api/todos/:id` - Delete a todo

## Database

This application uses MongoDB. Make sure you have MongoDB installed and running on your system, or configure the MONGODB_URI in the backend [.env](backend/.env) file to point to your MongoDB instance.

For local development, the default configuration expects MongoDB to be running on the default port (27017) with a database named "todoapp".

## Useful Scripts

### Backend Scripts:

- `npm run indexes` - Create database indexes
- `npm run seed` - Populate database with sample data
- `npm run test-api` - Test API endpoints

### Creating Database Indexes:

After starting the backend server, you can create indexes for better performance:

```bash
cd backend
npm run indexes
```

### Seeding Sample Data:

To populate the database with sample todos:

```bash
cd backend
npm run seed
```
