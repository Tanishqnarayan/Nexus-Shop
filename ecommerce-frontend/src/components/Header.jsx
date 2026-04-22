import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import './Header.css';

const Header = () => {
  const { userInfo, logoutUser } = useAuth();
  const { cartItems } = useCart();
  const navigate = useNavigate();

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  const cartCount = cartItems.reduce((a, i) => a + i.qty, 0);

  return (
    <header className="glass header-nav">
      <div className="container">
        <Link to="/" className="brand gradient-text">
          <h1>NexusShop</h1>
        </Link>
        <nav>
          <ul className="nav-links">
            <li>
              <Link to="/cart">
                Cart {cartCount > 0 && <span className="cart-badge">{cartCount}</span>}
              </Link>
            </li>
            {userInfo ? (
              <>
                <li><span className="user-name">Hi, {userInfo.name}</span></li>
                <li><button className="nav-btn" onClick={handleLogout}>Logout</button></li>
              </>
            ) : (
              <li><Link to="/login">Sign In</Link></li>
            )}
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
