import React, { useState, useEffect } from 'react';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import TaskDetail from './components/TaskDetail';
import { taskAPI } from './services/api';
import './styles/App.css';

function App() {
    const [tasks, setTasks] = useState([]);
    const [selectedTask, setSelectedTask] = useState(null);
    const [showTaskForm, setShowTaskForm] = useState(false);
    const [editingTask, setEditingTask] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);

    // Load tasks on component mount
    useEffect(() => {
        loadTasks();
    }, []);

    const loadTasks = async () => {
        try {
            setLoading(true);
            setError(null);
            const tasksData = await taskAPI.getAll();
            setTasks(tasksData);
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    const handleCreateTask = async (taskData) => {
        try {
            const newTask = await taskAPI.create(taskData);
            setTasks(prev => [newTask, ...prev]);
            setShowTaskForm(false);
            setError(null);
        } catch (err) {
            setError(err.message);
        }
    };

    const handleUpdateTask = async (id, taskData) => {
        try {
            const updatedTask = await taskAPI.update(id, taskData);
            setTasks(prev => prev.map(task =>
                task.id === id ? updatedTask : task
            ));
            setEditingTask(null);
            setShowTaskForm(false);
            setError(null);

            // Update selected task if it's the one being edited
            if (selectedTask && selectedTask.id === id) {
                const detailedTask = await taskAPI.getById(id);
                setSelectedTask(detailedTask);
            }
        } catch (err) {
            setError(err.message);
        }
    };

    const handleDeleteTask = async (id) => {
        if (window.confirm('Are you sure you want to delete this task? This will also delete all comments.')) {
            try {
                await taskAPI.delete(id);
                setTasks(prev => prev.filter(task => task.id !== id));
                if (selectedTask && selectedTask.id === id) {
                    setSelectedTask(null);
                }
                setError(null);
            } catch (err) {
                setError(err.message);
            }
        }
    };

    const handleTaskSelect = async (task) => {
        try {
            const detailedTask = await taskAPI.getById(task.id);
            setSelectedTask(detailedTask);
        } catch (err) {
            setError(err.message);
        }
    };

    const handleEditTask = (task) => {
        setEditingTask(task);
        setShowTaskForm(true);
    };

    const handleNewTask = () => {
        setEditingTask(null);
        setShowTaskForm(true);
    };

    const handleCancelForm = () => {
        setShowTaskForm(false);
        setEditingTask(null);
    };

    const handleTaskUpdate = () => {
        // Refresh the selected task to get updated comments
        if (selectedTask) {
            handleTaskSelect(selectedTask);
        }
        // Refresh the task list to get updated counts
        loadTasks();
    };

    return (
        <div className="app">
            <header className="app-header">
                <h1>Task Management System</h1>
                <button
                    className="btn btn-primary"
                    onClick={handleNewTask}
                >
                    + New Task
                </button>
            </header>

            {error && (
                <div className="error-banner">
                    <span>{error}</span>
                    <button onClick={() => setError(null)}>×</button>
                </div>
            )}

            <div className="app-content">
                <div className="sidebar">
                    <TaskList
                        tasks={tasks}
                        onTaskSelect={handleTaskSelect}
                        onTaskEdit={handleEditTask}
                        onTaskDelete={handleDeleteTask}
                        selectedTaskId={selectedTask?.id}
                        loading={loading}
                    />
                </div>

                <div className="main-content">
                    {showTaskForm ? (
                        <TaskForm
                            task={editingTask}
                            onSubmit={editingTask ?
                                (data) => handleUpdateTask(editingTask.id, data) :
                                handleCreateTask
                            }
                            onCancel={handleCancelForm}
                        />
                    ) : selectedTask ? (
                        <TaskDetail
                            task={selectedTask}
                            onTaskUpdate={handleTaskUpdate}
                            onTaskEdit={handleEditTask}
                        />
                    ) : (
                        <div className="empty-state">
                            <h2>Welcome to Task Management</h2>
                            <p>Select a task from the sidebar to view details and comments, or create a new task to get started.</p>
                            <button className="btn btn-primary" onClick={handleNewTask}>
                                Create Your First Task
                            </button>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default App;

