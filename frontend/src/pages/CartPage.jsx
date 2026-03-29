import { useCart } from '../context/CartContext'
import CartItem from '../components/ShoppingCart/CartItem'

function CartPage() {
    const { cart, getTotalPrice, clearCart } = useCart()

    if (cart.length === 0) {
        return (
            <div className="cart-page empty-cart">
                <h2>Shopping Cart</h2>
                <p>Your cart is empty</p>
                <button
                    className="continue-shopping-btn"
                    onClick={() => {
                        console.log('Continue Shopping clicked');
                        window.location.href = '/';
                    }}
                >
                    Continue Shopping
                </button>
            </div>
        )
    }

    const total = getTotalPrice()

    return (
        <div className="cart-page">
            <h2>Shopping Cart</h2>
            <div className="cart-container">
                <div className="cart-items">
                    {cart.map(item => (
                        <CartItem key={item.id} item={item} />
                    ))}
                </div>
                <div className="cart-summary">
                    <h3>Order Summary</h3>
                    <button
                        className="clear-cart-btn"
                        onClick={() => {
                            if (window.confirm('Are you sure you want to clear your cart?')) {
                                clearCart()
                            }
                        }}
                    >
                        Clear Cart
                    </button>
                    <div className="summary-row">
                        <span>Subtotal:</span>
                        <span>${total.toFixed(2)}</span>
                    </div>
                    <div className="summary-row">
                        <span>Shipping:</span>
                        <span>Free</span>
                    </div>
                    <div className="summary-row">
                        <span>Tax:</span>
                        <span>${(total * 0.1).toFixed(2)}</span>
                    </div>
                    <div className="summary-row total">
                        <span>Total:</span>
                        <span>${(total * 1.1).toFixed(2)}</span>
                    </div>
                    <button
                        className="checkout-btn"
                        onClick={() => {
                            console.log('Proceed to Checkout clicked');
                            window.location.href = '/checkout';
                        }}
                    >
                        Proceed to Checkout
                    </button>
                    <button
                        className="continue-shopping-btn"
                        onClick={() => {
                            console.log('Continue Shopping clicked');
                            window.location.href = '/';
                        }}
                    >
                        Continue Shopping
                    </button>
                </div>
            </div>
        </div>
    )
}

export default CartPage
