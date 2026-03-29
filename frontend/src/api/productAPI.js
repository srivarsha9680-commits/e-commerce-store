import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || '/api'

export const getProducts = async (filters = {}) => {
    try {
        const params = new URLSearchParams()
        if (filters.category) params.append('category', filters.category)
        if (filters.search) params.append('search', filters.search)
        if (filters.tag) params.append('tag', filters.tag)

        const queryString = params.toString() ? `?${params.toString()}` : ''
        const response = await axios.get(`${API_URL}/products${queryString}`)
        return response.data
    } catch (error) {
        throw new Error(error.response?.data?.message || 'Failed to fetch products')
    }
}

export const getProductById = async (id) => {
    try {
        const response = await axios.get(`${API_URL}/products/${id}`)
        return response.data
    } catch (error) {
        throw new Error(error.response?.data?.message || 'Failed to fetch product')
    }
}
