import api from './axiosConfig';

export const getPets = async () => {
    const response = await api.get('/pets');
    return response.data;
};

export const addPet = async (petData) => {
    const response = await api.post('/pets', petData);
    return response.data;
};

export const updatePet = async (petId, petData) => {
    const response = await api.put(`/pets/${petId}`, petData);
    return response.data;
};

export const deletePet = async (petId) => {
    const response = await api.delete(`/pets/${petId}`);
    return response.data;
};