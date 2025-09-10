import React, { useState } from 'react';
import CommentList from './CommentList';
import CommentForm from './CommentForm';
import { Clock, CheckCircle, Play, Edit3, MessageCircle, Calendar } from 'lucide-react';

const TaskDetail = ({ task, onTaskUpdate, onTaskEdit }) => {
    const [showCommentForm, setShowCommentForm] = useState(false);
    const [editingComment, setEditingComment] = useState(null);

    const getStatusIcon = (status) => {
        switch (status) {
            case 'pending':
                return <Clock size={20} className="status-icon pending" />;
            case 'in_progress':
                return <Play size={20} className="status-icon in-progress" />;
            case 'completed':
                return <CheckCircle size={20} className="status-icon completed" />;
            default:
                return <Clock size={20} className="status-icon" />;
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

    const getStatusColor = (status) => {
        switch (status) {
            case 'pending':
                return '#f59e0b';
            case 'in_progress':
                return '#3b82f6';
            case 'completed':
                return '#10b981';
            default:
                return '#6b7280';
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric',
            hour: '2-digit',
            minute: '2-digit'
        });
    };

    const handleCommentSubmit = () => {
        setShowCommentForm(false);
        setEditingComment(null);
        onTaskUpdate();
    };

    const handleEditComment = (comment) => {
        setEditingComment(comment);
        setShowCommentForm(true);
    };

    const handleCancelComment = () => {
        setShowCommentForm(false);
        setEditingComment(null);
    };

    const handleNewComment = () => {
        setEditingComment(null);
        setShowCommentForm(true);
    };

    return (
        <div className="task-detail">
            <div className="task-detail-header">
                <div className="task-title-section">
                    <h1 className="task-title">{task.title}</h1>
                    <button
                        className="btn btn-secondary"
                        onClick={() => onTaskEdit(task)}
                        title="Edit task"
                    >
                        <Edit3 size={20} />
                        Edit Task
                    </button>
                </div>

                <div className="task-status-badge" style={{ backgroundColor: getStatusColor(task.status) }}>
                    {getStatusIcon(task.status)}
                    <span>{getStatusLabel(task.status)}</span>
                </div>
            </div>

            {task.description && (
                <div className="task-description-section">
                    <h3>Description</h3>
                    <p className="task-description">{task.description}</p>
                </div>
            )}

            <div className="task-metadata">
                <div className="metadata-item">
                    <Calendar size={16} />
                    <span>Created: {formatDate(task.created_at)}</span>
                </div>
                {task.updated_at !== task.created_at && (
                    <div className="metadata-item">
                        <Calendar size={16} />
                        <span>Updated: {formatDate(task.updated_at)}</span>
                    </div>
                )}
                <div className="metadata-item">
                    <MessageCircle size={16} />
                    <span>{task.comments?.length || 0} comment{task.comments?.length !== 1 ? 's' : ''}</span>
                </div>
            </div>

            <div className="comments-section">
                <div className="comments-header">
                    <h3>Comments</h3>
                    <button
                        className="btn btn-primary"
                        onClick={handleNewComment}
                    >
                        <MessageCircle size={20} />
                        Add Comment
                    </button>
                </div>

                {showCommentForm && (
                    <CommentForm
                        taskId={task.id}
                        comment={editingComment}
                        onSubmit={handleCommentSubmit}
                        onCancel={handleCancelComment}
                    />
                )}

                <CommentList
                    comments={task.comments || []}
                    onCommentEdit={handleEditComment}
                    onCommentUpdate={onTaskUpdate}
                />
            </div>
        </div>
    );
};

export default TaskDetail;

