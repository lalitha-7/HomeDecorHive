
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  FiMinus,
  FiPlus,
  FiShoppingBag,
  FiArrowLeft,
  FiLock,
} from 'react-icons/fi';
import { apiFetch, getAccessToken } from '../../api';
import { useCart } from '../../context/CartContext';
import './index.css';

const ProductDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { refreshCartCount } = useCart();

  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [quantity, setQuantity] = useState(1);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const [error, setError] = useState('');
  const [notification, setNotification] = useState('');

  useEffect(() => {
    const fetchProductDetails = async () => {
      try {
        setLoading(true);
        setError('');
        setProduct(null);
        setRelatedProducts([]);
        setQuantity(1);

        const hasToken = Boolean(getAccessToken());

        const response = await apiFetch(`/api/products/${id}/`, {
          public: !hasToken,
        });

        if (!response.ok) {
          if (response.status === 404) {
            throw new Error(
              'Product not found or unavailable. Limited Collection products require customer login.'
            );
          }

          throw new Error('Unable to load product details.');
        }

        const data = await response.json();
        setProduct(data);

        if (data.category) {
          const relatedResponse = await apiFetch(
            `/api/products/?category=${encodeURIComponent(data.category)}&page_size=5`,
            {
              public: !data.is_limited,
            }
          );

          if (relatedResponse.ok) {
            const relatedData = await relatedResponse.json();

            setRelatedProducts(
              (relatedData.results || relatedData)
                .filter((item) => item.id !== data.id)
                .slice(0, 4)
            );
          }
        }
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProductDetails();
  }, [id]);

  const addToCart = async () => {
    if (!getAccessToken()) {
      navigate('/login');
      return;
    }

    if (!product.availability) {
      setNotification('This product is currently unavailable.');
      return;
    }

    try {
      setAddingToCart(true);
      setNotification('');

      const response = await apiFetch('/api/cart/add/', {
        method: 'POST',
        body: JSON.stringify({
          product_id: product.id,
          quantity,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error ||
          data.detail ||
          'Unable to add this product to your cart.'
        );
      }

      await refreshCartCount();

      setNotification('Product added to cart successfully!');
    } catch (err) {
      setNotification(err.message);
    } finally {
      setAddingToCart(false);
    }
  };

  if (loading) {
    return (
      <div className="product-details-message">
        Loading product details...
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="product-details-message">
        <h2>{error || 'Product not found.'}</h2>
        <Link to="/products" className="back-to-products">
          <FiArrowLeft /> Back to Products
        </Link>
      </div>
    );
  }

  const backLink = product.is_limited
    ? '/limited-collection'
    : '/products';

  return (
    <main className="product-details-page">
      <Link to={backLink} className="product-back-link">
        <FiArrowLeft />
        {product.is_limited
          ? 'Back to Limited Collection'
          : 'Continue Shopping'}
      </Link>

      <section className="product-details-container">
        <div className="product-details-image">
          <img src={product.imageUrl} alt={product.title} />
        </div>

        <div className="product-details-info">
          <p className="details-brand">{product.brand}</p>

          {product.is_limited && (
            <span className="limited-product-tag">
              LIMITED COLLECTION
            </span>
          )}

          <h1>{product.title}</h1>

          <div className="details-rating">
            <span>★</span>
            {product.rating} / 5
            <span className="details-review-count">
              ({product.total_reviews} reviews)
            </span>
          </div>

          <p className="details-price">
            ₹{Number(product.price).toLocaleString('en-IN')}
          </p>

          <p className="details-description">
            Bring elegance and comfort into your home with this beautiful
            {` ${product.title.toLowerCase()}`}. Carefully selected to
            complement your living space.
          </p>

          <div className="details-divider" />

          <div className="details-specifications">
            <div>
              <span>Category</span>
              <Link
                to={`/products?category=${encodeURIComponent(product.category)}`}
              >
                {product.category}
              </Link>
            </div>

            <div>
              <span>Material</span>
              <strong>{product.material}</strong>
            </div>

            <div>
              <span>Dimensions</span>
              <strong>{product.dimensions}</strong>
            </div>

            <div>
              <span>Availability</span>
              <strong
                className={
                  product.availability ? 'available' : 'unavailable'
                }
              >
                {product.availability ? 'In Stock' : 'Out of Stock'}
              </strong>
            </div>
          </div>

          <div className="details-divider" />

          {product.is_limited && (
            <div className="limited-exclusive-message">
              <FiLock />
              <p>
                An exclusive Limited Collection piece, available
                for purchase by logged-in customers.
              </p>
            </div>
          )}

          <div className="details-purchase">
            <div className="quantity-selector">
              <button
                type="button"
                onClick={() =>
                  setQuantity((current) => Math.max(1, current - 1))
                }
                disabled={quantity <= 1}
                aria-label="Decrease quantity"
              >
                <FiMinus />
              </button>

              <span>{quantity}</span>

              <button
                type="button"
                onClick={() =>
                  setQuantity((current) => current + 1)
                }
                aria-label="Increase quantity"
              >
                <FiPlus />
              </button>
            </div>

            <button
              type="button"
              className="add-to-cart-button"
              onClick={addToCart}
              disabled={!product.availability || addingToCart}
            >
              <FiShoppingBag />
              {addingToCart ? 'Adding...' : 'Add to Cart'}
            </button>
          </div>

          {notification && (
            <div className="product-notification" role="status">
              {notification}
            </div>
          )}
        </div>
      </section>

      {relatedProducts.length > 0 && (
        <section className="related-products-section">
          <div className="related-products-heading">
            <p>MORE TO EXPLORE</p>
            <h2>You May Also Like</h2>
          </div>

          <div className="products-grid">
            {relatedProducts.map((item) => (
              <Link
                to={`/products/${item.id}`}
                className="product-card"
                key={item.id}
              >
                <div className="product-image-container">
                  <img
                    src={item.imageUrl}
                    alt={item.title}
                    className="product-image"
                  />
                </div>

                <div className="product-card-details">
                  <p className="product-brand">{item.brand}</p>
                  <h3>{item.title}</h3>

                  <p className="product-price">
                    ₹{Number(item.price).toLocaleString('en-IN')}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </main>
  );
};

export default ProductDetails;
