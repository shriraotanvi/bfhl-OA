import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export const processEdges = async (edges) => {
    try {
        const response = await axios.post(`${API_BASE_URL}/bfhl`, {
            data: edges
        });
        return response.data;
    } catch (error) {
        console.error('API Error:', error);
        throw error.response?.data || { message: 'Failed to connect to server' };
    }
};
