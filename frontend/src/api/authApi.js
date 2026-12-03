import api from './axiosConfig';

export const registerUser = async (userData) => {
    const response = await api.post('/users/register', userData);
    return response.data;
};

export const loginUser = async (userData) => {
    const response = await api.post('/users/login', userData);

    if (response.data.token) {
        localStorage.setItem('token', response.data.token);
    }

    return response.data;
};

export const logoutUser = () => {
    localStorage.removeItem('token');
};