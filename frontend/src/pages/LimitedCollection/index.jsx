
import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { FiLock, FiArrowRight } from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import { apiFetch } from '../../api';
import './index.css';

const LimitedCollection = () => {
  const { isAuthenticated } = useAuth();
  const location = useLocation();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchLimitedProducts = async () => {
      if (!isAuthenticated) {
        setProducts([]);
        return;
      }

      setLoading(true);
      setError('');

      try {
        const response = await apiFetch(
          '/api/products/?is_limited=true&page_size=100'
        );

        if (!response.ok) {
          throw new Error('Unable to load the Limited Collection.');
        }

        const data = await response.json();
        console.log('Limited Collection API response:', data);
        setProducts(data.results || data);
      } catch (err) {
        setError(err.message || 'Something went wrong.');
      } finally {
        setLoading(false);
      }
    };

    fetchLimitedProducts();
  }, [isAuthenticated]);

  if (!isAuthenticated) {
    return (
      <main className="limited-locked-page">
        <div className="limited-locked-card">
          <div className="limited-lock-icon">
            <FiLock />
          </div>
          <span className="limited-eyebrow">EXCLUSIVE ACCESS</span>
          <h1>A Collection Worth Discovering</h1>
          <p>
            Explore our carefully selected Limited Collection.
            Sign in to discover these exclusive home decor pieces.
          </p>
          <Link
            to="/login"
            state={{ from: location }}
            className="limited-login-button"
          >
            Login to Explore <FiArrowRight />
          </Link>
          <span className="limited-register-text">
            New to HomeDecorHive? <Link to="/register">Create an account</Link>
          </span>
        </div>
      </main>
    );
  }

  return (
    <main className="limited-page">
      <section className="limited-hero">
        <span className="limited-eyebrow">EXCLUSIVE COLLECTION</span>
        <h1>The Limited Collection</h1>
        <p>
          Discover distinctive pieces selected to bring character,
          elegance, and personality into your home.
        </p>
      </section>

      <section className="limited-products-section">
        <div className="limited-section-heading">
          <div>
            <span className="limited-eyebrow">CURATED FOR YOU</span>
            <h2>Explore the Collection</h2>
          </div>
          {!loading && !error && (
            <span className="limited-product-count">
              {products.length} {products.length === 1 ? 'piece' : 'pieces'}
            </span>
          )}
        </div>

        {loading && (
          <div className="limited-message">Loading exclusive pieces...</div>
        )}

        {error && (
          <div className="limited-message limited-error">{error}</div>
        )}

        {!loading && !error && products.length === 0 && (
          <div className="limited-message">
            No products are currently available in this collection.
          </div>
        )}

        {!loading && !error && products.length > 0 && (
          <div className="limited-product-grid">
            {products.map((product) => (
              <Link
                to={`/products/${product.id}`}
                className="limited-product-card"
                key={product.id}
              >
                <div className="limited-product-image">
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    loading="lazy"
                  />
                  <span className="limited-product-tag">LIMITED</span>
                </div>

                <div className="limited-product-info">
                  <span className="limited-product-brand">
                    {product.brand}
                  </span>
                  <h3>{product.title}</h3>
                  <span className="limited-product-price">
                    ₹{Number(product.price).toLocaleString('en-IN')}
                  </span>
                  <span className="limited-view-product">
                    View Details <FiArrowRight />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>
    </main>
  );
};

export default LimitedCollection;
