import { useState, useEffect } from 'react'
import ProductCard from '../components/ProductCard/ProductCard'
import { getProducts } from '../api/productAPI'

function HomePage() {
    const [products, setProducts] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [search, setSearch] = useState('')
    const [category, setCategory] = useState('')
    const [categories, setCategories] = useState([])

    const fetch = async (filters = {}) => {
        try {
            setLoading(true)
            const data = await getProducts(filters)
            setProducts(data)
            if (!filters.category) {
                // derive categories only when not filtering
                const cats = [...new Set(data.map(p => p.category))]
                setCategories(cats)
            }
        } catch (err) {
            setError(err.message)
        } finally {
            setLoading(false)
        }
    }

    useEffect(() => {
        fetch()
    }, [])

    useEffect(() => {
        // refetch when search or category change
        const filters = {}
        if (search) filters.search = search
        if (category) filters.category = category
        fetch(filters)
    }, [search, category])

    if (loading) return <div className="loading">Loading products...</div>
    if (error) return (
        <div className="error">
            <p>Error: {error}</p>
            <p>Please make sure the backend server is running and reload the page.</p>
        </div>
    )

    return (
        <div className="home-page">
            <section className="hero-section">
                <h1>Discover the Future of Shopping</h1>
                <p className="store-description">
                    Our AI-curated catalog delivers the latest gadgets and accessories designed for modern living.
                </p>
                <div className="hero-buttons">
                    <button
                        className="btn btn-primary btn-lg hero-cta"
                        onClick={() => window.scrollTo({ top: document.querySelector('.products-grid').offsetTop, behavior: 'smooth' })}
                    >
                        Shop Now
                    </button>
                    <button
                        className="btn btn-outline btn-lg hero-secondary"
                        onClick={() => window.location.href = '/cart'}
                    >
                        View Deals
                    </button>
                </div>
            </section>

            {/* filters */}
            <div className="filters-section">
                <div className="filter-group">
                    <label htmlFor="search">Search</label>
                    <input
                        id="search"
                        type="text"
                        value={search}
                        placeholder="Search products..."
                        onChange={e => setSearch(e.target.value)}
                    />
                </div>
                <div className="filter-group">
                    <label htmlFor="category">Category</label>
                    <select
                        id="category"
                        value={category}
                        onChange={e => setCategory(e.target.value)}
                        className="sort-dropdown"
                    >
                        <option value="">All</option>
                        {categories.map(cat => (
                            <option key={cat} value={cat}>{cat}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="products-grid">
                {products.length === 0 ? (
                    <p className="error">No products found.</p>
                ) : (
                    products.map(product => (
                        <ProductCard key={product.id} product={product} />
                    ))
                )}
            </div>
        </div>
    )
}

export default HomePage
