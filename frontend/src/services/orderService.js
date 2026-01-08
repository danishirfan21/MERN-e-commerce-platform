import api from './api';

export const orderService = {
  createOrder: async (orderData) => {
    const response = await api.post('/orders', orderData);
    return response.data;
  },

  getOrderById: async (id) => {
    const response = await api.get(`/orders/${id}`);
    return response.data;
  },

  getMyOrders: async () => {
    const response = await api.get('/orders/myorders');
    return response.data;
  },

  getOrders: async () => {
    const response = await api.get('/orders');
    return response.data;
  },

  updateOrderToPaid: async (id, paymentResult) => {
    const response = await api.put(`/orders/${id}/pay`, paymentResult);
    return response.data;
  },

  updateOrderToDelivered: async (id) => {
    const response = await api.put(`/orders/${id}/deliver`);
    return response.data;
  },

  createPaymentIntent: async (amount) => {
    const response = await api.post('/orders/create-payment-intent', {
      amount,
    });
    return response.data;
  },
};
