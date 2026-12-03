import api from './axiosConfig';

export const getProducts = async (signal) => {
    const response = await api.get('/products', { signal });
    return response.data;
};

export const getCategories = async (signal) => {
    const response = await api.get('/categories', { signal });
    return response.data;
};

export const addProduct = async (productData) => {
    const response = await api.post('/products', productData);
    return response.data;
};

export const updateProduct = async (id, productData) => {
    const response = await api.put(`/products/${id}`, productData);
    return response.data;
};

export const deleteProduct = async (id) => {
    const response = await api.delete(`/products/${id}`);
    return response.data;
};