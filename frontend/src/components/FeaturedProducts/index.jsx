 
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiStar } from 'react-icons/fi';
import { apiFetch } from '../../api.js';
import './index.css';

const FeaturedProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError('');

        const response = await apiFetch('/api/products/?page_size=4', {
          public: true,
        });

        if (!response.ok) {
          throw new Error('Unable to load products. Please try again.');
        }

        const data = await response.json();

        setProducts(Array.isArray(data) ? data : data.results || []);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="featured-section">
      <div className="featured-heading">
        <div>
          <span className="featured-subtitle">OUR SELECTION</span>
          <h2>Our Featured Pieces</h2>
          <p>Beautifully chosen pieces to make your space special.</p>
        </div>

        <Link to="/products" className="featured-view-all">
          View All Products <FiArrowRight />
        </Link>
      </div>

      {loading && (
        <div className="featured-message">
          Loading beautiful pieces...
        </div>
      )}

      {error && (
        <div className="featured-message featured-error">
          {error}
          <button onClick={() => window.location.reload()}>
            Try Again
          </button>
        </div>
      )}

      {!loading && !error && products.length === 0 && (
        <div className="featured-message">
          No products available at the moment.
        </div>
      )}

      {!loading && !error && products.length > 0 && (
        <div className="featured-grid">
          {products.map((product) => (
            <article className="featured-card" key={product.id}>
              <Link
                to={`/products/${product.id}`}
                className="featured-image"
              >
                <img
                  src={product.imageUrl}
                  alt={product.title}
                />

                {product.is_limited && (
                  <span className="featured-badge">
                    Limited Edition
                  </span>
                )}
              </Link>

              <div className="featured-info">
                <span className="featured-brand">
                  {product.brand}
                </span>

                <Link to={`/products/${product.id}`}>
                  <h3>{product.title}</h3>
                </Link>

                <div className="featured-rating">
                  <FiStar />
                  <span>{product.rating}</span>
                  <span className="featured-reviews">
                    ({product.total_reviews} reviews)
                  </span>
                </div>

                <div className="featured-card-bottom">
                  <span className="featured-price">
                    ₹{Number(product.price).toLocaleString('en-IN')}
                  </span>

                  <Link
                    to={`/products/${product.id}`}
                    className="featured-details"
                  >
                    View Details <FiArrowRight />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  );
};

export default FeaturedProducts;
