import axios from 'axios';

const API_BASE_URL = '/api';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Error handler
const handleError = (error) => {
    if (error.response) {
        throw new Error(error.response.data.error || 'An error occurred');
    } else if (error.request) {
        throw new Error('Network error - please check your connection');
    } else {
        throw new Error('An unexpected error occurred');
    }
};

// Task API functions
export const taskAPI = {
    getAll: async (status = null) => {
        try {
            const params = status ? { status } : {};
            const response = await api.get('/tasks', { params });
            return response.data;
        } catch (error) {
            handleError(error);
        }
    },

    getById: async (id) => {
        try {
            const response = await api.get(`/tasks/${id}`);
            return response.data;
        } catch (error) {
            handleError(error);
        }
    },

    create: async (taskData) => {
        try {
            const response = await api.post('/tasks', taskData);
            return response.data;
        } catch (error) {
            handleError(error);
        }
    },

    update: async (id, taskData) => {
        try {
            const response = await api.put(`/tasks/${id}`, taskData);
            return response.data;
        } catch (error) {
            handleError(error);
        }
    },

    delete: async (id) => {
        try {
            await api.delete(`/tasks/${id}`);
            return true;
        } catch (error) {
            handleError(error);
        }
    },
};

// Comment API functions
export const commentAPI = {
    getAll: async (taskId = null) => {
        try {
            const params = taskId ? { task_id: taskId } : {};
            const response = await api.get('/comments', { params });
            return response.data;
        } catch (error) {
            handleError(error);
        }
    },

    getById: async (id) => {
        try {
            const response = await api.get(`/comments/${id}`);
            return response.data;
        } catch (error) {
            handleError(error);
        }
    },

    getByTask: async (taskId) => {
        try {
            const response = await api.get(`/comments/task/${taskId}`);
            return response.data;
        } catch (error) {
            handleError(error);
        }
    },

    create: async (commentData) => {
        try {
            const response = await api.post('/comments', commentData);
            return response.data;
        } catch (error) {
            handleError(error);
        }
    },

    createForTask: async (taskId, commentData) => {
        try {
            const response = await api.post(`/comments/task/${taskId}`, commentData);
            return response.data;
        } catch (error) {
            handleError(error);
        }
    },

    update: async (id, commentData) => {
        try {
            const response = await api.put(`/comments/${id}`, commentData);
            return response.data;
        } catch (error) {
            handleError(error);
        }
    },

    delete: async (id) => {
        try {
            await api.delete(`/comments/${id}`);
            return true;
        } catch (error) {
            handleError(error);
        }
    },
};

// Health check
export const healthCheck = async () => {
    try {
        const response = await api.get('/health');
        return response.data;
    } catch (error) {
        handleError(error);
    }
};

