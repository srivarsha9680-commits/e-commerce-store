import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || '/api'

export const processPayment = async (orderData) => {
    try {
        const response = await axios.post(`${API_URL}/orders`, orderData)
        return response.data
    } catch (error) {
        throw new Error(error.response?.data?.message || 'Payment processing failed')
    }
}

export const getOrderStatus = async (orderId) => {
    try {
        const response = await axios.get(`${API_URL}/orders/${orderId}`)
        return response.data
    } catch (error) {
        throw new Error(error.response?.data?.message || 'Failed to fetch order status')
    }
}
