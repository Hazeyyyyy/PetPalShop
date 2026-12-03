import api from './axiosConfig';

export const placeOrder = async (userId, couponCode = '') => {
    const response = await api.post(`/orders/${userId}`, {
        coupon_code: couponCode
    });

    return response.data;
};

export const getOrders = async (userId) => {
    const response = await api.get(`/orders/${userId}`);
    return response.data;
};

export const getOrderDetails = async (orderId) => {
    const response = await api.get(`/orders/details/${orderId}`);
    return response.data;
};

export const updateOrderStatus = async (orderId, status) => {
    const response = await api.put(`/orders/${orderId}/status`, {
        order_status: status
    });

    return response.data;
};