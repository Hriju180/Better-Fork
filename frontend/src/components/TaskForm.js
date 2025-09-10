import React, { useState, useEffect } from 'react';
import { X, Save } from 'lucide-react';

const TaskForm = ({ task, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        status: 'pending'
    });
    const [errors, setErrors] = useState({});
    const [isSubmitting, setIsSubmitting] = useState(false);

    // Populate form when editing existing task
    useEffect(() => {
        if (task) {
            setFormData({
                title: task.title || '',
                description: task.description || '',
                status: task.status || 'pending'
            });
        }
    }, [task]);

    const validateForm = () => {
        const newErrors = {};

        if (!formData.title.trim()) {
            newErrors.title = 'Title is required';
        } else if (formData.title.trim().length > 200) {
            newErrors.title = 'Title must be less than 200 characters';
        }

        if (formData.description.length > 1000) {
            newErrors.description = 'Description must be less than 1000 characters';
        }

        if (!['pending', 'in_progress', 'completed'].includes(formData.status)) {
            newErrors.status = 'Invalid status selected';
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
            await onSubmit({
                title: formData.title.trim(),
                description: formData.description.trim(),
                status: formData.status
            });
        } catch (error) {
            console.error('Form submission error:', error);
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

    return (
        <div className="task-form-container">
            <div className="task-form-header">
                <h2>{task ? 'Edit Task' : 'Create New Task'}</h2>
                <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={onCancel}
                    disabled={isSubmitting}
                >
                    <X size={20} />
                </button>
            </div>

            <form onSubmit={handleSubmit} className="task-form">
                <div className="form-group">
                    <label htmlFor="title" className="form-label">
                        Title <span className="required">*</span>
                    </label>
                    <input
                        type="text"
                        id="title"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        className={`form-input ${errors.title ? 'error' : ''}`}
                        placeholder="Enter task title..."
                        maxLength={200}
                        disabled={isSubmitting}
                    />
                    {errors.title && <span className="error-text">{errors.title}</span>}
                    <small className="form-help">
                        {formData.title.length}/200 characters
                    </small>
                </div>

                <div className="form-group">
                    <label htmlFor="description" className="form-label">
                        Description
                    </label>
                    <textarea
                        id="description"
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        className={`form-textarea ${errors.description ? 'error' : ''}`}
                        placeholder="Enter task description..."
                        rows={4}
                        maxLength={1000}
                        disabled={isSubmitting}
                    />
                    {errors.description && <span className="error-text">{errors.description}</span>}
                    <small className="form-help">
                        {formData.description.length}/1000 characters
                    </small>
                </div>

                <div className="form-group">
                    <label htmlFor="status" className="form-label">
                        Status
                    </label>
                    <select
                        id="status"
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                        className={`form-select ${errors.status ? 'error' : ''}`}
                        disabled={isSubmitting}
                    >
                        <option value="pending">Pending</option>
                        <option value="in_progress">In Progress</option>
                        <option value="completed">Completed</option>
                    </select>
                    {errors.status && <span className="error-text">{errors.status}</span>}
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
                                {task ? 'Updating...' : 'Creating...'}
                            </>
                        ) : (
                            <>
                                <Save size={20} />
                                {task ? 'Update Task' : 'Create Task'}
                            </>
                        )}
                    </button>
                </div>
            </form>
        </div>
    );
};

export default TaskForm;

