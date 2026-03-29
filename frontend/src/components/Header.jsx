import { useCart } from '../context/CartContext'

function Header() {
    const { cart } = useCart()
    const cartCount = cart.reduce((total, item) => total + item.quantity, 0)

    return (
        <header className="header">
            <div className="header-content">
                <button
                    className="logo"
                    onClick={() => {
                        console.log('Logo clicked');
                        window.location.href = '/';
                    }}
                >
                    <h1>E-Commerce Store</h1>
                </button>
                <nav className="nav">
                    <button
                        className="nav-link"
                        onClick={() => {
                            console.log('Home clicked');
                            window.location.href = '/';
                        }}
                    >
                        Home
                    </button>
                    <button className="nav-link" onClick={() => alert('Today\'s Deals - Feature coming soon!')}>Today's Deals</button>
                    <button className="nav-link" onClick={() => alert('Customer Service - Contact us at support@ecommerce.com')}>Customer Service</button>
                    <button className="nav-link" onClick={() => alert('Gift Cards - Feature coming soon!')}>Gift Cards</button>
                    <button
                        className="nav-link cart-link"
                        onClick={() => {
                            console.log('Cart button clicked');
                            window.location.href = '/cart';
                        }}
                    >
                        <span className="cart-text">Cart</span>
                        {cartCount > 0 && <span className="cart-count">{cartCount}</span>}
                    </button>
                </nav>
            </div>
        </header>
    )
}

export default Header
