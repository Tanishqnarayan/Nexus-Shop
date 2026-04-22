import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import './CartScreen.css';

const CartScreen = () => {
  const { cartItems, removeFromCart } = useCart();

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  return (
    <div className="cart-screen animate-fade-in">
      <h1 className="section-title">Shopping Cart</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart glass">
          <p>Your cart is empty.</p>
          <Link to="/" className="btn btn-primary">Browse Products</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-items">
            {cartItems.map((item) => (
              <div key={item.product} className="cart-item glass">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-details">
                  <Link to={`/product/${item.product}`}>
                    <h3>{item.name}</h3>
                  </Link>
                  <p className="cart-item-price">₹{item.price.toFixed(2)} × {item.qty}</p>
                </div>
                <button
                  className="btn btn-glass remove-btn"
                  onClick={() => removeFromCart(item.product)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="cart-summary glass">
            <h2>Order Summary</h2>
            <div className="summary-row">
              <span>Items ({cartItems.reduce((a, i) => a + i.qty, 0)})</span>
              <span className="gradient-text summary-total">₹{totalPrice.toFixed(2)}</span>
            </div>
            <Link to="/checkout" className="btn btn-primary checkout-btn">
              Proceed to Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartScreen;
