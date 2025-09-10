import React from 'react';
import { Edit3, Trash2, User, Clock } from 'lucide-react';
import { commentAPI } from '../services/api';

const CommentList = ({ comments, onCommentEdit, onCommentUpdate }) => {
    const handleDeleteComment = async (commentId) => {
        if (window.confirm('Are you sure you want to delete this comment?')) {
            try {
                await commentAPI.delete(commentId);
                onCommentUpdate();
            } catch (error) {
                console.error('Error deleting comment:', error);
                alert('Failed to delete comment. Please try again.');
            }
        }
    };

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const now = new Date();
        const diffInSeconds = Math.floor((now - date) / 1000);
        const diffInMinutes = Math.floor(diffInSeconds / 60);
        const diffInHours = Math.floor(diffInMinutes / 60);
        const diffInDays = Math.floor(diffInHours / 24);

        if (diffInSeconds < 60) {
            return 'just now';
        } else if (diffInMinutes < 60) {
            return `${diffInMinutes} minute${diffInMinutes !== 1 ? 's' : ''} ago`;
        } else if (diffInHours < 24) {
            return `${diffInHours} hour${diffInHours !== 1 ? 's' : ''} ago`;
        } else if (diffInDays < 7) {
            return `${diffInDays} day${diffInDays !== 1 ? 's' : ''} ago`;
        } else {
            return date.toLocaleDateString('en-US', {
                month: 'short',
                day: 'numeric',
                year: date.getFullYear() !== now.getFullYear() ? 'numeric' : undefined
            });
        }
    };

    const formatFullDate = (dateString) => {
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

    if (!comments || comments.length === 0) {
        return (
            <div className="comments-empty">
                <MessageCircle size={48} className="empty-icon" />
                <h4>No comments yet</h4>
                <p>Be the first to add a comment to this task.</p>
            </div>
        );
    }

    return (
        <div className="comment-list">
            {comments.map((comment) => (
                <div key={comment.id} className="comment-item">
                    <div className="comment-header">
                        <div className="comment-author">
                            <User size={16} className="author-icon" />
                            <span className="author-name">{comment.author}</span>
                        </div>

                        <div className="comment-actions">
                            <div className="comment-time" title={formatFullDate(comment.created_at)}>
                                <Clock size={14} />
                                <span>{formatDate(comment.created_at)}</span>
                                {comment.updated_at !== comment.created_at && (
                                    <span className="edited-indicator" title={`Edited: ${formatFullDate(comment.updated_at)}`}>
                                        (edited)
                                    </span>
                                )}
                            </div>

                            <div className="action-buttons">
                                <button
                                    className="action-btn edit"
                                    onClick={() => onCommentEdit(comment)}
                                    title="Edit comment"
                                >
                                    <Edit3 size={14} />
                                </button>
                                <button
                                    className="action-btn delete"
                                    onClick={() => handleDeleteComment(comment.id)}
                                    title="Delete comment"
                                >
                                    <Trash2 size={14} />
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="comment-content">
                        {comment.content.split('\n').map((paragraph, index) => (
                            <p key={index}>{paragraph}</p>
                        ))}
                    </div>
                </div>
            ))}
        </div>
    );
};

// Import MessageCircle for the empty state
const MessageCircle = ({ size, className }) => (
    <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={className}
    >
        <path d="m3 21 1.9-5.7a8.5 8.5 0 1 1 3.8 3.8z" />
    </svg>
);

export default CommentList;

