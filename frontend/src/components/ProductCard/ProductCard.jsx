import { useState } from 'react'
import { useCart } from '../../context/CartContext'

function ProductCard({ product }) {
    const { addToCart } = useCart()
    const [isWishlisted, setIsWishlisted] = useState(false)
    const [isCompared, setIsCompared] = useState(false)

    const handleAddToCart = () => {
        console.log('Add to Cart clicked for:', product.name);
        addToCart(product);
    }

    const handleBuyNow = () => {
        console.log('Buy Now clicked for:', product.name);
        addToCart(product)
        // Navigate to checkout - we'll implement this
        window.location.href = '/cart'
    }

    const handleWishlist = () => {
        console.log('Wishlist toggled for:', product.name);
        setIsWishlisted(!isWishlisted)
        // In a real app, this would save to user's wishlist
    }

    const handleCompare = () => {
        console.log('Compare toggled for:', product.name);
        setIsCompared(!isCompared)
        // In a real app, this would add to comparison
    }

    return (
        <div className="product-card">
            {product.tags && product.tags.length > 0 && (
                <div className="product-badge">{product.tags[0]}</div>
            )}
            <div className="product-image">
                <img src={product.image} alt={product.name} />
                <div className="product-actions">
                    <button
                        className={`action-btn wishlist-btn ${isWishlisted ? 'active' : ''}`}
                        onClick={handleWishlist}
                        title="Add to Wishlist"
                    >
                        ♥
                    </button>
                    <button
                        className={`action-btn compare-btn ${isCompared ? 'active' : ''}`}
                        onClick={handleCompare}
                        title="Compare"
                    >
                        ⇄
                    </button>
                </div>
            </div>
            <div className="product-info">
                <h3 className="product-name">{product.name}</h3>
                <p className="product-description">{product.description}</p>
                {product.rating && (
                    <div className="product-rating">
                        {Array.from({ length: 5 }, (_, i) => (
                            <span key={i} className="star">
                                {i < Math.floor(product.rating) ? '★' : '☆'}
                            </span>
                        ))}
                        <span className="rating-number">{product.rating.toFixed(1)}</span>
                        <span className="review-count">({product.reviews})</span>
                    </div>
                )}
                {product.features && product.features.length > 0 && (
                    <ul className="product-features">
                        {product.features.slice(0, 2).map((f, idx) => (
                            <li key={idx}>{f}</li>
                        ))}
                    </ul>
                )}
                <div className="product-footer">
                    <div className="price-section">
                        <span className="product-price">${product.price.toFixed(2)}</span>
                        {product.stock < 10 && (
                            <span className="stock-warning">Only {product.stock} left!</span>
                        )}
                    </div>
                    <div className="button-group">
                        <button className="btn btn-primary btn-sm add-to-cart-btn" onClick={handleAddToCart}>
                            Add to Cart
                        </button>
                        <button className="btn btn-secondary btn-sm buy-now-btn" onClick={handleBuyNow}>
                            Buy Now
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ProductCard
