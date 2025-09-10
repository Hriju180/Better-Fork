import React from 'react';
import { Clock, CheckCircle, Play, MessageCircle, Edit3, Trash2 } from 'lucide-react';

const TaskList = ({
    tasks,
    onTaskSelect,
    onTaskEdit,
    onTaskDelete,
    selectedTaskId,
    loading
}) => {
    const getStatusIcon = (status) => {
        switch (status) {
            case 'pending':
                return <Clock size={16} className="status-icon pending" />;
            case 'in_progress':
                return <Play size={16} className="status-icon in-progress" />;
            case 'completed':
                return <CheckCircle size={16} className="status-icon completed" />;
            default:
                return <Clock size={16} className="status-icon" />;
        }
    };

    const getStatusLabel = (status) => {
        switch (status) {
            case 'pending':
                return 'Pending';
            case 'in_progress':
                return 'In Progress';
            case 'completed':
                return 'Completed';
            default:
                return status;
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    if (loading) {
        return (
            <div className="task-list">
                <div className="loading-state">
                    <div className="loading-spinner"></div>
                    <p>Loading tasks...</p>
                </div>
            </div>
        );
    }

    if (tasks.length === 0) {
        return (
            <div className="task-list">
                <div className="empty-list">
                    <p>No tasks found</p>
                    <small>Create a new task to get started</small>
                </div>
            </div>
        );
    }

    return (
        <div className="task-list">
            <div className="task-list-header">
                <h3>Tasks ({tasks.length})</h3>
            </div>

            <div className="task-items">
                {tasks.map((task) => (
                    <div
                        key={task.id}
                        className={`task-item ${selectedTaskId === task.id ? 'selected' : ''}`}
                        onClick={() => onTaskSelect(task)}
                    >
                        <div className="task-content">
                            <div className="task-header">
                                <h4 className="task-title">{task.title}</h4>
                                <div className="task-actions">
                                    <button
                                        className="action-btn edit"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onTaskEdit(task);
                                        }}
                                        title="Edit task"
                                    >
                                        <Edit3 size={14} />
                                    </button>
                                    <button
                                        className="action-btn delete"
                                        onClick={(e) => {
                                            e.stopPropagation();
                                            onTaskDelete(task.id);
                                        }}
                                        title="Delete task"
                                    >
                                        <Trash2 size={14} />
                                    </button>
                                </div>
                            </div>

                            {task.description && (
                                <p className="task-description">
                                    {task.description.length > 60
                                        ? `${task.description.substring(0, 60)}...`
                                        : task.description}
                                </p>
                            )}

                            <div className="task-meta">
                                <div className="task-status">
                                    {getStatusIcon(task.status)}
                                    <span>{getStatusLabel(task.status)}</span>
                                </div>

                                <div className="task-comments">
                                    <MessageCircle size={14} />
                                    <span>{task.comments_count || 0}</span>
                                </div>
                            </div>

                            <div className="task-date">
                                <small>Created {formatDate(task.created_at)}</small>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default TaskList;

