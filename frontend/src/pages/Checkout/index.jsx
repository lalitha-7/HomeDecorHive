
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { FiMapPin, FiTruck, FiCreditCard, FiCheckCircle } from 'react-icons/fi';
import { ClipLoader } from 'react-spinners';
import { apiFetch, getAccessToken } from '../../api';
import './index.css';

const Checkout = () => {
  const [cartItems, setCartItems] = useState([]);
  const [address, setAddress] = useState('');
  const [assembly, setAssembly] = useState('SELF');
  const [paymentMethod, setPaymentMethod] = useState('COD');
  const [loading, setLoading] = useState(true);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [error, setError] = useState('');
  const [order, setOrder] = useState(null);

  const navigate = useNavigate();

  const fetchCart = useCallback(async () => {
    try {
      const response = await apiFetch('/api/cart/');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail ||
          data.error ||
          `Cart request failed. Status: ${response.status}`
        );
      }

      const items = Array.isArray(data) ? data : data.results || [];

      if (items.length === 0) {
        navigate('/cart', { replace: true });
        return;
      }

      setCartItems(items);
    } catch (err) {
      setError(err.message || 'Unable to load your cart.');
    } finally {
      setLoading(false);
    }
  }, [navigate]);

  useEffect(() => {
    if (!getAccessToken()) {
      navigate('/login', { replace: true });
      return;
    }

    fetchCart();
  }, [navigate, fetchCart]);

  const subtotal = cartItems.reduce(
    (total, item) => total + Number(item.product.price) * item.quantity,
    0
  );

  const handlePlaceOrder = async (e) => {
    e.preventDefault();
    setError('');

    if (!address.trim()) {
      setError('Please enter your delivery address.');
      return;
    }

    if (address.trim().length < 10) {
      setError('Please enter a complete delivery address.');
      return;
    }

    if (cartItems.length === 0) {
      setError('Your cart is empty. Add products before placing an order.');
      return;
    }

    setPlacingOrder(true);

    try {
      const response = await apiFetch('/api/orders/checkout/', {
        method: 'POST',
        body: JSON.stringify({
          address: address.trim(),
          assembly,
          payment_method: paymentMethod,
        }),
      });

      const contentType = response.headers.get('content-type');
      const data = contentType?.includes('application/json')
        ? await response.json()
        : {};

      if (!response.ok) {
        const errorMessages = Object.values(data)
          .flat(Infinity)
          .filter((value) => typeof value === 'string');

        throw new Error(
          errorMessages.join(' ') ||
          `Unable to place your order. Status: ${response.status}`
        );
      }

      setOrder(data.order || data);
      setCartItems([]);
    } catch (err) {
      setError(err.message || 'Something went wrong while placing your order.');
    } finally {
      setPlacingOrder(false);
    }
  };

  if (loading) {
    return (
      <div className="checkout-loading">
        <ClipLoader color="#8b6747" size={40} />
        <p>Preparing your checkout...</p>
      </div>
    );
  }

  if (order) {
    return (
      <main className="checkout-page">
        <div className="order-success">
          <FiCheckCircle className="success-icon" />
          <span>ORDER CONFIRMED</span>
          <h1>Thank you for your order!</h1>
          <p>
            Your order has been placed successfully. We'll take care of the
            next steps.
          </p>

          {order.id && (
            <div className="success-order-number">
              Order Number: #{order.id}
            </div>
          )}

          <Link to="/products" className="checkout-primary-button">
            Continue Shopping
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="checkout-page">
      <div className="checkout-heading">
        <span>HOME DECOR HIVE</span>
        <h1>Checkout</h1>
        <p>Just a few more details before your order is placed.</p>
      </div>

      {error && <div className="checkout-error">{error}</div>}

      <form
        className="checkout-layout"
        onSubmit={handlePlaceOrder}
        noValidate
      >
        <div className="checkout-form-section">
          <section className="checkout-card">
            <div className="checkout-section-heading">
              <FiMapPin />
              <div>
                <h2>Delivery Address</h2>
                <p>Where should we deliver your order?</p>
              </div>
            </div>

            <label htmlFor="delivery-address">Full Delivery Address</label>
            <textarea
              id="delivery-address"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              placeholder="Enter house/flat number, street, area, city, state and PIN code..."
              rows={5}
            />
          </section>

          <section className="checkout-card">
            <div className="checkout-section-heading">
              <FiTruck />
              <div>
                <h2>Assembly Preference</h2>
                <p>Choose how you would like your furniture assembled.</p>
              </div>
            </div>

            <div className="checkout-options">
              <label className={`checkout-option ${assembly === 'SELF' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="assembly"
                  value="SELF"
                  checked={assembly === 'SELF'}
                  onChange={(e) => setAssembly(e.target.value)}
                />
                <div>
                  <strong>Self Assembly</strong>
                  <p>I'll assemble the product myself.</p>
                </div>
              </label>

              <label className={`checkout-option ${assembly === 'ASSISTED' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="assembly"
                  value="ASSISTED"
                  checked={assembly === 'ASSISTED'}
                  onChange={(e) => setAssembly(e.target.value)}
                />
                <div>
                  <strong>Assisted Assembly</strong>
                  <p>I prefer assistance with assembly.</p>
                </div>
              </label>
            </div>
          </section>

          <section className="checkout-card">
            <div className="checkout-section-heading">
              <FiCreditCard />
              <div>
                <h2>Payment Method</h2>
                <p>Select your preferred payment method.</p>
              </div>
            </div>

            <div className="checkout-options">
              <label className={`checkout-option ${paymentMethod === 'COD' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="payment"
                  value="COD"
                  checked={paymentMethod === 'COD'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <div>
                  <strong>Cash on Delivery</strong>
                  <p>Pay when your order arrives.</p>
                </div>
              </label>

              <label className={`checkout-option ${paymentMethod === 'ONLINE' ? 'selected' : ''}`}>
                <input
                  type="radio"
                  name="payment"
                  value="ONLINE"
                  checked={paymentMethod === 'ONLINE'}
                  onChange={(e) => setPaymentMethod(e.target.value)}
                />
                <div>
                  <strong>Online Payment</strong>
                  <p>Record online payment as your selected method. No transaction will be processed.</p>
                </div>
              </label>
            </div>
          </section>
        </div>

        <aside className="checkout-summary">
          <h2>Order Summary</h2>

          <div className="checkout-products">
            {cartItems.map((item) => (
              <div className="checkout-product" key={item.id}>
                <img
                  src={item.product.imageUrl}
                  alt={item.product.title}
                />

                <div className="checkout-product-info">
                  <strong>{item.product.title}</strong>
                  <span>Quantity: {item.quantity}</span>
                  <span>
                    ₹{(Number(item.product.price) * item.quantity).toLocaleString('en-IN')}
                  </span>
                </div>
              </div>
            ))}
          </div>

          <div className="checkout-summary-row">
            <span>Subtotal</span>
            <span>₹{subtotal.toLocaleString('en-IN')}</span>
          </div>

          <div className="checkout-summary-row">
            <span>Delivery</span>
            <span>Calculated separately</span>
          </div>

          <div className="checkout-summary-total">
            <span>Estimated Total</span>
            <strong>₹{subtotal.toLocaleString('en-IN')}</strong>
          </div>

          <button
            type="submit"
            className="checkout-primary-button"
            disabled={placingOrder || cartItems.length === 0}
          >
            {placingOrder ? 'Placing Order...' : 'Place Order'}
          </button>

          <p className="checkout-secure-note">
            Your order total is calculated by our server.
          </p>

          <Link to="/cart" className="checkout-back-link">
            Back to Cart
          </Link>
        </aside>
      </form>
    </main>
  );
};

export default Checkout;
