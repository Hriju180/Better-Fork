import React, { useState, useEffect } from 'react';
import { Send, X } from 'lucide-react';
import { commentAPI } from '../services/api';

const CommentForm = ({ taskId, comment, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        content: '',
        author: ''
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Populate form when editing existing comment
    useEffect(() => {
        if (comment) {
            setFormData({
                content: comment.content || '',
                author: comment.author || ''
            });
        } else {
            // For new comments, keep author from localStorage if available
            const savedAuthor = localStorage.getItem('commentAuthor') || '';
            setFormData({
                content: '',
                author: savedAuthor
            });
        }
    }, [comment]);

    const validateForm = () => {
        const newErrors = {};

        if (!formData.content.trim()) {
            newErrors.content = 'Comment content is required';
        } else if (formData.content.trim().length > 1000) {
            newErrors.content = 'Comment must be less than 1000 characters';
        }

        if (!formData.author.trim()) {
            newErrors.author = 'Author name is required';
        } else if (formData.author.trim().length > 100) {
            newErrors.author = 'Author name must be less than 100 characters';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        setIsSubmitting(true);
        try {
            const trimmedData = {
                content: formData.content.trim(),
                author: formData.author.trim()
            };

            if (comment) {
                // Update existing comment
                await commentAPI.update(comment.id, trimmedData);
            } else {
                // Create new comment
                await commentAPI.createForTask(taskId, trimmedData);
                // Save author name for future comments
                localStorage.setItem('commentAuthor', trimmedData.author);
            }

            onSubmit();
        } catch (error) {
            console.error('Comment submission error:', error);
            setErrors({ submit: error.message });
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));

        // Clear error for this field when user starts typing
        if (errors[name]) {
            setErrors(prev => ({
                ...prev,
                [name]: ''
            }));
        }
    };

    const handleKeyDown = (e) => {
        // Submit on Ctrl+Enter
        if (e.ctrlKey && e.key === 'Enter') {
            handleSubmit(e);
        }
    };

    return (
        <div className="comment-form-container">
            <div className="comment-form-header">
                <h4>{comment ? 'Edit Comment' : 'Add New Comment'}</h4>
                <button
                    type="button"
                    className="btn btn-secondary small"
                    onClick={onCancel}
                    disabled={isSubmitting}
                >
                    <X size={16} />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="comment-form">
                {errors.submit && (
                    <div className="error-banner">
                        {errors.submit}
                    </div>
                )}

                <div className="form-group">
                    <label htmlFor="author" className="form-label">
                        Your Name <span className="required">*</span>
                    </label>
                    <input
                        type="text"
                        id="author"
                        name="author"
                        value={formData.author}
                        onChange={handleChange}
                        className={`form-input ${errors.author ? 'error' : ''}`}
                        placeholder="Enter your name..."
                        maxLength={100}
                        disabled={isSubmitting || !!comment} // Disable when editing
                    />
                    {errors.author && <span className="error-text">{errors.author}</span>}
                    {comment && (
                        <small className="form-help">
                            Author name cannot be changed when editing a comment
                        </small>
                    )}
                </div>

                <div className="form-group">
                    <label htmlFor="content" className="form-label">
                        Comment <span className="required">*</span>
                    </label>
                    <textarea
                        id="content"
                        name="content"
                        value={formData.content}
                        onChange={handleChange}
                        onKeyDown={handleKeyDown}
                        className={`form-textarea ${errors.content ? 'error' : ''}`}
                        placeholder="Write your comment here..."
                        rows={4}
                        maxLength={1000}
                        disabled={isSubmitting}
                    />
                    {errors.content && <span className="error-text">{errors.content}</span>}
                    <small className="form-help">
                        {formData.content.length}/1000 characters • Press Ctrl+Enter to submit
                    </small>
                </div>

                <div className="form-actions">
                    <button
                        type="button"
                        className="btn btn-secondary"
                        onClick={onCancel}
                        disabled={isSubmitting}
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        className="btn btn-primary"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? (
                            <>
                                <div className="loading-spinner small"></div>
                                {comment ? 'Updating...' : 'Posting...'}
                            </>
                        ) : (
                            <>
                                <Send size={16} />
                                {comment ? 'Update Comment' : 'Post Comment'}
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default CommentForm;

