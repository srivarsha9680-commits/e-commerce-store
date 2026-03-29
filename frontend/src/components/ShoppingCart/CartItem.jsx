import { useCart } from '../../context/CartContext'

function CartItem({ item }) {
    const { updateQuantity, removeFromCart } = useCart()

    return (
        <div className="cart-item">
            <div className="item-image">
                <img src={item.image} alt={item.name} />
            </div>
            <div className="item-details">
                <h4>{item.name}</h4>
                <p className="item-price">${item.price.toFixed(2)} each</p>
            </div>
            <div className="item-quantity">
                <button onClick={() => updateQuantity(item.id, item.quantity - 1)}>-</button>
                <span>{item.quantity}</span>
                <button onClick={() => updateQuantity(item.id, item.quantity + 1)}>+</button>
            </div>
            <div className="item-subtotal">
                ${(item.price * item.quantity).toFixed(2)}
            </div>
            <div className="cart-item-actions">
                <button
                    className="remove-btn"
                    onClick={() => removeFromCart(item.id)}
                >
                    Remove
                </button>
                <button
                    className="save-for-later-btn"
                    onClick={() => {
                        // In a real app, this would move to wishlist
                        removeFromCart(item.id)
                    }}
                >
                    Save for Later
                </button>
            </div>
        </div>
    )
}

export default CartItem
