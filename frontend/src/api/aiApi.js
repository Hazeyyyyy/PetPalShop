import api from './axiosConfig';

export const getAIRecommendations = async (question) => {
    const response = await api.post('/ai/recommendations', {
        question: question
    });

    return response.data;
};