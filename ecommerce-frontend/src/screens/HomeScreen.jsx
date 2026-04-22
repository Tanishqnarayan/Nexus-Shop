import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { getProducts } from '../services/api';
import ProductCard from '../components/ProductCard';
import './HomeScreen.css';

const CATEGORY_ICONS = {
  'Electronics': '⚡',
  'Fashion': '👗',
  'Accessories': '🎧',
  'Home & Kitchen': '🏠',
  'Sports & Outdoors': '🏅',
  'Books & Stationery': '📚',
};

const HomeScreen = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');
  const [visibleSections, setVisibleSections] = useState({});
  const catalogRef = useRef(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const { data } = await getProducts();
        setProducts(data);
        setLoading(false);
      } catch (err) {
        setError(err.response?.data?.message || err.message);
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Intersection Observer for scroll animations
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => ({ ...prev, [entry.target.id]: true }));
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll('.observe-section').forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [loading]);

  const categories = [...new Set(products.map((p) => p.category))];

  const filteredProducts = products.filter((p) => {
    const matchesCategory = selectedCategory === 'All' || p.category === selectedCategory;
    const matchesSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const featuredProducts = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 4);

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="home-screen">
      {/* Animated Hero */}
      <section className="hero">
        <div className="hero-particles">
          {[...Array(20)].map((_, i) => (
            <div key={i} className="particle" style={{
              '--x': `${Math.random() * 100}%`,
              '--y': `${Math.random() * 100}%`,
              '--duration': `${3 + Math.random() * 4}s`,
              '--delay': `${Math.random() * 3}s`,
              '--size': `${4 + Math.random() * 8}px`,
            }} />
          ))}
        </div>
        <div className="hero-content animate-fade-in">
          <span className="hero-badge">✨ Premium Shopping Experience</span>
          <h1 className="hero-title">
            Discover <span className="gradient-text">NexusShop</span>
          </h1>
          <p className="hero-subtitle">
            Curated products, unbeatable prices, seamless experience.
          </p>
          <div className="hero-actions">
            <button className="btn btn-primary btn-lg" onClick={scrollToCatalog}>
              Shop Now →
            </button>
            <Link to="/login" className="btn btn-glass btn-lg">
              Join Free
            </Link>
          </div>
          <div className="hero-stats">
            <div className="stat">
              <span className="stat-number">{products.length}+</span>
              <span className="stat-label">Products</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-number">{categories.length}</span>
              <span className="stat-label">Categories</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-number">24/7</span>
              <span className="stat-label">Support</span>
            </div>
          </div>
        </div>
      </section>

      {/* Category Cards */}
      <section
        id="categories-section"
        className={`observe-section categories-section ${visibleSections['categories-section'] ? 'visible' : ''}`}
      >
        <h2 className="section-title">Shop by Category</h2>
        <div className="category-cards">
          {categories.map((cat) => (
            <button
              key={cat}
              className={`category-card glass ${selectedCategory === cat ? 'active' : ''}`}
              onClick={() => { setSelectedCategory(cat); scrollToCatalog(); }}
            >
              <span className="category-icon">{CATEGORY_ICONS[cat] || '🛒'}</span>
              <span className="category-name">{cat}</span>
              <span className="category-count">
                {products.filter((p) => p.category === cat).length} items
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      {featuredProducts.length > 0 && (
        <section
          id="featured-section"
          className={`observe-section featured-section ${visibleSections['featured-section'] ? 'visible' : ''}`}
        >
          <h2 className="section-title">⭐ Top Rated</h2>
          <div className="featured-grid">
            {featuredProducts.map((product) => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Full Catalog */}
      <section
        ref={catalogRef}
        id="catalog-section"
        className={`observe-section catalog-section ${visibleSections['catalog-section'] ? 'visible' : ''}`}
      >
        <div className="catalog-header">
          <h2 className="section-title">All Products</h2>
          <div className="search-bar glass">
            <span className="search-icon">🔍</span>
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
        </div>

        <div className="category-filters">
          <button
            className={`btn ${selectedCategory === 'All' ? 'btn-primary' : 'btn-glass'}`}
            onClick={() => setSelectedCategory('All')}
          >
            All
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              className={`btn ${selectedCategory === cat ? 'btn-primary' : 'btn-glass'}`}
              onClick={() => setSelectedCategory(cat)}
            >
              {CATEGORY_ICONS[cat]} {cat}
            </button>
          ))}
        </div>

        {loading && <div className="loader"><div className="spinner" /></div>}
        {error && <p className="error-text">{error}</p>}

        <div className="products-grid">
          {filteredProducts.map((product, index) => (
            <div key={product._id} style={{ animationDelay: `${index * 0.05}s` }} className="product-animate">
              <ProductCard product={product} />
            </div>
          ))}
        </div>

        {!loading && filteredProducts.length === 0 && (
          <div className="empty-state glass">
            <span className="empty-icon">🔎</span>
            <p>No products found matching your criteria.</p>
            <button className="btn btn-glass" onClick={() => { setSearchTerm(''); setSelectedCategory('All'); }}>
              Clear Filters
            </button>
          </div>
        )}
      </section>
    </div>
  );
};

export default HomeScreen;
