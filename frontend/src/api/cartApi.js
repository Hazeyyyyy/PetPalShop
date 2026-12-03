import api from './axiosConfig';

export const getCart = async (userId) => {
    const response = await api.get(`/cart/${userId}`);
    return response.data;
};

export const addToCart = async (userId, productId, quantity) => {
    const response = await api.post(`/cart/${userId}/items`, {
        product_id: productId,
        quantity: quantity
    });

    return response.data;
};

export const updateCartItem = async (userId, cartItemId, quantity) => {
    const response = await api.put(
        `/cart/${userId}/items/${cartItemId}`,
        { quantity: quantity }
    );

    return response.data;
};

export const removeCartItem = async (userId, cartItemId) => {
    const response = await api.delete(
        `/cart/${userId}/items/${cartItemId}`
    );

    return response.data;
};