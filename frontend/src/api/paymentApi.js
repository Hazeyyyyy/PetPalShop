import api from './axiosConfig';

export const createCheckout = async (orderId) => {
    const response = await api.post(`/payments/checkout/${orderId}`);
    return response.data;
};

export const getPayment = async (orderId) => {
    const response = await api.get(`/payments/${orderId}`);
    return response.data;
};

export const reconcilePayment = async (orderId) => {
    const response = await api.post(`/payments/reconcile/${orderId}`);
    return response.data;
};