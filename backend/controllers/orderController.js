import { createOrder, getOrderById } from '../models/Product.js'

export const processOrder = (req, res) => {
    try {
        const orderData = req.body

        // Validate order data
        if (!orderData.customer || !orderData.items || !orderData.total) {
            return res.status(400).json({ message: 'Missing required order fields' })
        }

        // Simulate payment processing
        const order = createOrder(orderData)

        res.status(201).json({
            message: 'Order created successfully',
            order: order
        })
    } catch (error) {
        res.status(500).json({ message: 'Error processing order', error: error.message })
    }
}

export const getOrder = (req, res) => {
    try {
        const { id } = req.params
        const order = getOrderById(id)

        if (!order) {
            return res.status(404).json({ message: 'Order not found' })
        }

        res.json(order)
    } catch (error) {
        res.status(500).json({ message: 'Error fetching order', error: error.message })
    }
}
