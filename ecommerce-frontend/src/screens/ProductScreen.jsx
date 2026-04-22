import { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { getProductById } from '../services/api';
import { useCart } from '../context/CartContext';
import './ProductScreen.css';

const ProductScreen = () => {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [qty, setQty] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [added, setAdded] = useState(false);
  const { addToCart } = useCart();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const { data } = await getProductById(id);
        setProduct(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  const handleAddToCart = () => {
    addToCart(product, qty);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  if (loading) return <p className="loading-text">Loading...</p>;
  if (error) return <p className="error-text">{error}</p>;
  if (!product) return null;

  return (
    <div className="product-screen animate-fade-in">
      <div className="product-detail glass">
        <div className="product-detail-image">
          <img src={product.image} alt={product.name} />
        </div>
        <div className="product-detail-info">
          <h1>{product.name}</h1>
          <span className="detail-category">{product.category}</span>
          <p className="detail-description">{product.description}</p>

          <div className="detail-meta">
            <span className="detail-price">₹{product.price.toFixed(2)}</span>
            <span className="detail-rating">⭐ {product.rating}</span>
          </div>

          <p className={`stock-status ${product.countInStock > 0 ? 'in-stock' : 'out-of-stock'}`}>
            {product.countInStock > 0 ? `In Stock (${product.countInStock})` : 'Out of Stock'}
          </p>

          {product.countInStock > 0 && (
            <div className="add-to-cart-section">
              <select
                value={qty}
                onChange={(e) => setQty(Number(e.target.value))}
                className="qty-select"
              >
                {[...Array(product.countInStock).keys()].map((x) => (
                  <option key={x + 1} value={x + 1}>
                    {x + 1}
                  </option>
                ))}
              </select>
              <button className="btn btn-primary" onClick={handleAddToCart}>
                {added ? '✓ Added!' : 'Add to Cart'}
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductScreen;
