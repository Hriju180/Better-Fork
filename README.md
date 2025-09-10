# Task Management System

A full-stack application built with Flask (backend) and React (frontend) for managing tasks and comments.

## Features

- **Task Management**: Create, read, update, and delete tasks
- **Comment System**: Add, edit, and delete comments on tasks
- **RESTful APIs**: Well-structured API endpoints following CRUD principles
- **Automated Tests**: Comprehensive test suite for all API endpoints
- **Modern UI**: React-based frontend with intuitive user interface

## Backend Setup (Flask)

### Prerequisites
- Python 3.8+
- pip

### Installation

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
pip install -r ../requirements.txt
```

3. Set up environment variables (create a `.env` file):
```
SECRET_KEY=your-secret-key-here-change-in-production
DATABASE_URL=sqlite:///app.db
FLASK_ENV=development
FLASK_DEBUG=1
```

4. Run the application:
```bash
python app.py
```

The backend API will be available at `http://localhost:5000`


## API Endpoints

### Task Endpoints
- `GET /api/tasks` - Get all tasks
- `GET /api/tasks/<id>` - Get a specific task with comments
- `POST /api/tasks` - Create a new task
- `PUT /api/tasks/<id>` - Update a task
- `DELETE /api/tasks/<id>` - Delete a task

### Comment Endpoints
- `GET /api/comments` - Get all comments (optional `?task_id=` filter)
- `GET /api/comments/<id>` - Get a specific comment
- `POST /api/comments` - Create a new comment
- `PUT /api/comments/<id>` - Update a comment
- `DELETE /api/comments/<id>` - Delete a comment
- `GET /api/comments/task/<task_id>` - Get all comments for a task
- `POST /api/comments/task/<task_id>` - Create a comment for a task

### Health Check
- `GET /api/health` - API health status

## Frontend Setup (React)

### Prerequisites
- Node.js 16+
- npm

### Installation

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

The frontend will be available at `http://localhost:3000`

**Note**: Make sure the backend is running on `http://localhost:5000` before starting the frontend.

## Quick Setup

### Automated Setup (Recommended)

For backend:
```bash
chmod +x setup_backend.sh
./setup_backend.sh
```

For frontend:
```bash
chmod +x setup_frontend.sh
./setup_frontend.sh
```

### Manual Setup

1. Install backend dependencies and start server:
```bash
pip install -r requirements.txt
cd backend
python app.py
```

2. In a new terminal, install frontend dependencies and start:
```bash
cd frontend
npm install
npm start
```

3. Open your browser and navigate to `http://localhost:3000`

## Project Structure

```
├── backend/
│   ├── app.py              # Main Flask application
│   ├── config.py           # Configuration settings
│   ├── models.py           # Database models
│   └── routes/
│       ├── tasks.py        # Task API routes
│       └── comments.py     # Comment API routes
├── frontend/
│   ├── public/
│   │   └── index.html      # HTML template
│   ├── src/
│   │   ├── components/     # React components
│   │   │   ├── TaskList.js      # Task list sidebar
│   │   │   ├── TaskForm.js      # Task create/edit form
│   │   │   ├── TaskDetail.js    # Task detail view
│   │   │   ├── CommentList.js   # Comments display
│   │   │   └── CommentForm.js   # Comment create/edit form
│   │   ├── services/
│   │   │   └── api.js      # API service layer
│   │   ├── styles/
│   │   │   └── App.css     # Application styles
│   │   ├── App.js          # Main React component
│   │   └── index.js        # React app entry point
│   └── package.json        # Node.js dependencies
├── requirements.txt        # Python dependencies
└── README.md              # This file
```

## Data Models

### Task
- `id`: Unique identifier
- `title`: Task title (required)
- `description`: Task description
- `status`: pending, in_progress, or completed
- `created_at`: Creation timestamp
- `updated_at`: Last update timestamp

### Comment
- `id`: Unique identifier
- `content`: Comment text (required)
- `author`: Comment author (required)
- `task_id`: Associated task ID (required)
- `created_at`: Creation timestamp
- `updated_at`: Last update timestamp


## Features Implemented

### ✅ Task#1: Backend APIs (COMPLETED)
- **Complete CRUD APIs for Comments**: Create, read, update, and delete comments for tasks
- **Proper Error Handling**: Comprehensive validation and error responses
- **Database Relationships**: Comments are properly linked to tasks with cascade deletion
- **RESTful Design**: Following REST principles with appropriate HTTP methods and status codes

### ✅ Task#2: Frontend Interface (BONUS - COMPLETED)
- **Modern React UI**: Clean, responsive interface built with React 18
- **Task Management**: Full CRUD operations for tasks (create, edit, delete, view)
- **Comment System**: Add, edit, and delete comments on tasks with real-time updates
- **Professional Design**: Modern UI with smooth animations and intuitive UX
- **Responsive Layout**: Works seamlessly on desktop and mobile devices
- **State Management**: Efficient state handling with automatic data refresh

### Key Features
1. **Task Management**:
   - Create tasks with title, description, and status
   - Edit existing tasks
   - Delete tasks (with confirmation)
   - View task details with comments

2. **Comment System**:
   - Add comments to any task
   - Edit your own comments
   - Delete comments with confirmation
   - See comment timestamps and edit history
   - Real-time comment counts

3. **Developer Experience**:
   - Clean, modular code architecture
   - Full documentation
   - Error handling and validation

## Getting Started

Follow the manual setup instructions below to run the application:
