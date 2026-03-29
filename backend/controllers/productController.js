import { getProducts, getProductById } from '../models/Product.js'

export const getAllProducts = (req, res) => {
    try {
        let products = getProducts()

        const { category, search, tag } = req.query

        if (category) {
            products = products.filter(p =>
                p.category.toLowerCase() === category.toLowerCase()
            )
        }

        if (search) {
            const term = search.toLowerCase()
            products = products.filter(p =>
                p.name.toLowerCase().includes(term) ||
                p.description.toLowerCase().includes(term)
            )
        }

        if (tag) {
            products = products.filter(p =>
                Array.isArray(p.tags) && p.tags.map(t => t.toLowerCase()).includes(tag.toLowerCase())
            )
        }

        res.json(products)
    } catch (error) {
        res.status(500).json({ message: 'Error fetching products', error: error.message })
    }
}

export const getProduct = (req, res) => {
    try {
        const { id } = req.params
        const product = getProductById(id)

        if (!product) {
            return res.status(404).json({ message: 'Product not found' })
        }

        res.json(product)
    } catch (error) {
        res.status(500).json({ message: 'Error fetching product', error: error.message })
    }
}
