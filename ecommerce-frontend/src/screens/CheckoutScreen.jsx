import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { createOrder } from '../services/api';
import './CheckoutScreen.css';

const CheckoutScreen = () => {
  const { cartItems, clearCart } = useCart();
  const { userInfo } = useAuth();
  const navigate = useNavigate();

  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [country, setCountry] = useState('');
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);

  const totalPrice = cartItems.reduce((acc, item) => acc + item.price * item.qty, 0);

  const handlePlaceOrder = async (e) => {
    e.preventDefault();

    if (!userInfo) {
      navigate('/login');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await createOrder({
        orderItems: cartItems.map((item) => ({
          name: item.name,
          qty: item.qty,
          image: item.image,
          price: item.price,
          product: item.product,
        })),
        shippingAddress: { address, city, postalCode, country },
        totalPrice,
      });
      clearCart();
      setOrderPlaced(true);
    } catch (err) {
      setError(err.response?.data?.message || err.message);
    }
    setLoading(false);
  };

  if (orderPlaced) {
    return (
      <div className="checkout-screen animate-fade-in">
        <div className="order-success glass">
          <h1 className="gradient-text">Order Placed! 🎉</h1>
          <p>Thank you for your purchase. Your order is being processed.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Continue Shopping
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="checkout-screen animate-fade-in">
      <h1 className="section-title">Checkout</h1>

      {cartItems.length === 0 ? (
        <div className="empty-cart glass">
          <p>Your cart is empty.</p>
          <button className="btn btn-primary" onClick={() => navigate('/')}>
            Browse Products
          </button>
        </div>
      ) : (
        <div className="checkout-layout">
          <form className="shipping-form glass" onSubmit={handlePlaceOrder}>
            <h2>Shipping Address</h2>
            {error && <p className="error-text">{error}</p>}
            <div className="form-group">
              <label>Address</label>
              <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} required />
            </div>
            <div className="form-group">
              <label>City</label>
              <input type="text" value={city} onChange={(e) => setCity(e.target.value)} required />
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Postal Code</label>
                <input type="text" value={postalCode} onChange={(e) => setPostalCode(e.target.value)} required />
              </div>
              <div className="form-group">
                <label>Country</label>
                <input type="text" value={country} onChange={(e) => setCountry(e.target.value)} required />
              </div>
            </div>
            <button type="submit" className="btn btn-primary checkout-btn" disabled={loading}>
              {loading ? 'Placing Order...' : `Place Order — ₹${totalPrice.toFixed(2)}`}
            </button>
          </form>

          <div className="checkout-summary glass">
            <h2>Order Items</h2>
            {cartItems.map((item) => (
              <div key={item.product} className="checkout-item">
                <span>{item.name} × {item.qty}</span>
                <span>₹{(item.price * item.qty).toFixed(2)}</span>
              </div>
            ))}
            <div className="checkout-total">
              <span>Total</span>
              <span className="gradient-text">₹{totalPrice.toFixed(2)}</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutScreen;
