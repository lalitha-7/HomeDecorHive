
import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  FiTrash2,
  FiMinus,
  FiPlus,
  FiShoppingBag,
  FiPackage,
  FiChevronDown,
  FiChevronUp,
  FiCheckCircle,
  FiClock,
  FiTruck,
} from 'react-icons/fi';
import { ClipLoader } from 'react-spinners';
import { apiFetch, getAccessToken } from '../../api';
import { useCart } from '../../context/CartContext';
import './index.css';

const statusSteps = [
  { value: 'placed', label: 'Order Placed', icon: FiCheckCircle },
  { value: 'shipped', label: 'Shipped', icon: FiTruck },
  { value: 'delivered', label: 'Delivered', icon: FiPackage },
];

const getStatusLabel = (status) => {
  const labels = {
    placed: 'Order Placed',
    shipped: 'Shipped',
    delivered: 'Delivered',
    cancelled: 'Cancelled',
  };

  return labels[status] || status;
};

const OrderTracker = ({ status }) => {
  if (status === 'cancelled') {
    return (
      <div className="order-cancelled">
        <span className="order-cancelled-icon">
          <FiClock />
        </span>
        <div>
          <strong>Order Cancelled</strong>
          <p>This order has been cancelled.</p>
        </div>
      </div>
    );
  }

  const currentStep = statusSteps.findIndex(
    (step) => step.value === status
  );

  return (
    <div className="order-tracker">
      {statusSteps.map((step, index) => {
        const StepIcon = step.icon;
        const completed = currentStep >= index;

        return (
          <div
            className={`tracker-step ${completed ? 'completed' : ''} ${
              currentStep === index ? 'current' : ''
            }`}
            key={step.value}
          >
            <div className="tracker-icon">
              <StepIcon />
            </div>

            <span>{step.label}</span>

            {index !== statusSteps.length - 1 && (
              <div
                className={`tracker-line ${
                  currentStep > index ? 'active' : ''
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
};

const Cart = () => {
  const { setCartCountFromItems } = useCart();

  const [cartItems, setCartItems] = useState([]);
  const [orders, setOrders] = useState([]);
  const [activeTab, setActiveTab] = useState('cart');
  const [expandedOrder, setExpandedOrder] = useState(null);
  const [loading, setLoading] = useState(true);
  const [ordersLoading, setOrdersLoading] = useState(false);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);

  const navigate = useNavigate();

  const fetchCart = useCallback(async (showLoader = false) => {
    if (showLoader) {
      setLoading(true);
    }

    try {
      const response = await apiFetch('/api/cart/');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || data.error || 'Unable to load your cart.'
        );
      }

      const items = Array.isArray(data) ? data : data.results || [];

      setCartItems(items);
      setCartCountFromItems(items);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [setCartCountFromItems]);

  const fetchOrders = useCallback(async () => {
    setOrdersLoading(true);

    try {
      const response = await apiFetch('/api/orders/');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || data.error || 'Unable to load your orders.'
        );
      }

      setOrders(
        Array.isArray(data) ? data : data.results || []
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setOrdersLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!getAccessToken()) {
      navigate('/login', { replace: true });
      return;
    }

    fetchCart(true);
    fetchOrders();
  }, [navigate, fetchCart, fetchOrders]);

  useEffect(() => {
    if (!getAccessToken()) return;

    if (activeTab === 'cart') {
      fetchCart();
    }

    if (activeTab === 'orders') {
      fetchOrders();
    }
  }, [activeTab, fetchCart, fetchOrders]);

  const updateQuantity = async (itemId, quantity) => {
    if (quantity < 1) return;

    setUpdatingId(itemId);
    setError('');

    try {
      const response = await apiFetch(`/api/cart/items/${itemId}/`, {
        method: 'PATCH',
        body: JSON.stringify({ quantity }),
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(
          data.detail || 'Unable to update quantity.'
        );
      }

      await fetchCart();
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const removeItem = async (itemId) => {
    setUpdatingId(itemId);
    setError('');

    try {
      const response = await apiFetch(
        `/api/cart/items/${itemId}/delete/`,
        {
          method: 'DELETE',
        }
      );

      if (!response.ok) {
        throw new Error('Unable to remove this product.');
      }

      await fetchCart();
    } catch (err) {
      setError(err.message);
    } finally {
      setUpdatingId(null);
    }
  };

  const toggleOrder = (orderId) => {
    setExpandedOrder((current) =>
      current === orderId ? null : orderId
    );
  };

  const subtotal = cartItems.reduce(
    (total, item) =>
      total + Number(item.product.price) * item.quantity,
    0
  );

  if (loading) {
    return (
      <div className="cart-loading">
        <ClipLoader color="#8b6747" size={40} />
        <p>Loading your shopping bag...</p>
      </div>
    );
  }

  return (
    <main className="cart-page">
      <div className="cart-heading">
        <span>YOUR SHOPPING BAG</span>
        <h1>Shopping & Orders</h1>
        <p>
          Manage your selected pieces and keep track of your orders.
        </p>
      </div>

      <div className="cart-tabs">
        <button
          type="button"
          className={`cart-tab ${
            activeTab === 'cart' ? 'active' : ''
          }`}
          onClick={() => {
            setError('');
            setActiveTab('cart');
          }}
        >
          <FiShoppingBag />
          My Cart
          <span>{cartItems.length}</span>
        </button>

        <button
          type="button"
          className={`cart-tab ${
            activeTab === 'orders' ? 'active' : ''
          }`}
          onClick={() => {
            setError('');
            setActiveTab('orders');
          }}
        >
          <FiPackage />
          My Orders
          <span>{orders.length}</span>
        </button>
      </div>

      {error && <div className="cart-error">{error}</div>}

      {activeTab === 'cart' && (
        cartItems.length === 0 ? (
          <div className="cart-empty">
            <FiShoppingBag />
            <h2>Your cart is empty</h2>
            <p>
              Looks like you haven't added anything to your cart yet.
            </p>
            <Link to="/products" className="cart-shop-button">
              Explore Products
            </Link>
          </div>
        ) : (
          <div className="cart-layout">
            <section className="cart-items-section">
              <div className="cart-items-heading">
                <h2>Your Items</h2>
                <span>{cartItems.length} items</span>
              </div>

              {cartItems.map((item) => (
                <article className="cart-item" key={item.id}>
                  <Link to={`/products/${item.product.id}`}>
                    <img
                      src={item.product.imageUrl}
                      alt={item.product.title}
                      className="cart-item-image"
                    />
                  </Link>

                  <div className="cart-item-details">
                    <span className="cart-item-brand">
                      {item.product.brand}
                    </span>

                    <Link
                      to={`/products/${item.product.id}`}
                      className="cart-item-title"
                    >
                      {item.product.title}
                    </Link>

                    <p className="cart-item-price">
                      ₹{Number(
                        item.product.price
                      ).toLocaleString('en-IN')}
                    </p>

                    <div className="cart-item-actions">
                      <div className="quantity-control">
                        <button
                          type="button"
                          aria-label="Decrease quantity"
                          disabled={
                            updatingId === item.id ||
                            item.quantity <= 1
                          }
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity - 1
                            )
                          }
                        >
                          <FiMinus />
                        </button>

                        <span>{item.quantity}</span>

                        <button
                          type="button"
                          aria-label="Increase quantity"
                          disabled={updatingId === item.id}
                          onClick={() =>
                            updateQuantity(
                              item.id,
                              item.quantity + 1
                            )
                          }
                        >
                          <FiPlus />
                        </button>
                      </div>

                      <button
                        type="button"
                        className="cart-remove"
                        disabled={updatingId === item.id}
                        onClick={() => removeItem(item.id)}
                      >
                        <FiTrash2 />
                        Remove
                      </button>
                    </div>
                  </div>

                  <div className="cart-item-total">
                    ₹{(
                      Number(item.product.price) * item.quantity
                    ).toLocaleString('en-IN')}
                  </div>
                </article>
              ))}
            </section>

            <aside className="cart-summary">
              <h2>Order Summary</h2>

              <div className="cart-summary-row">
                <span>Subtotal</span>
                <span>
                  ₹{subtotal.toLocaleString('en-IN')}
                </span>
              </div>

              <div className="cart-summary-row">
                <span>Delivery</span>
                <span>Calculated at checkout</span>
              </div>

              <div className="cart-summary-total">
                <span>Estimated Total</span>
                <strong>
                  ₹{subtotal.toLocaleString('en-IN')}
                </strong>
              </div>

              <button
                type="button"
                className="cart-checkout-button"
                onClick={() => navigate('/checkout')}
              >
                Proceed to Checkout
              </button>

              <Link to="/products" className="continue-shopping">
                Continue Shopping
              </Link>
            </aside>
          </div>
        )
      )}

      {activeTab === 'orders' && (
        <section className="my-orders-section">
          <div className="orders-heading">
            <div>
              <h2>My Orders</h2>
              <p>
                View your purchases and follow their delivery progress.
              </p>
            </div>

            <button
              type="button"
              className="orders-refresh-button"
              onClick={fetchOrders}
              disabled={ordersLoading}
            >
              Refresh Orders
            </button>
          </div>

          {ordersLoading ? (
            <div className="orders-loading">
              <ClipLoader color="#8b6747" size={35} />
              <p>Loading your orders...</p>
            </div>
          ) : orders.length === 0 ? (
            <div className="orders-empty">
              <FiPackage />
              <h2>No orders yet</h2>
              <p>Your placed orders will appear here.</p>
              <Link to="/products" className="cart-shop-button">
                Explore Products
              </Link>
            </div>
          ) : (
            <div className="orders-list">
              {orders.map((order) => (
                <article className="order-card" key={order.id}>
                  <div className="order-card-header">
                    <div>
                      <span className="order-number">
                        ORDER #{order.id}
                      </span>
                      <p>
                        {new Date(
                          order.created_at
                        ).toLocaleDateString('en-IN', {
                          day: 'numeric',
                          month: 'long',
                          year: 'numeric',
                        })}
                      </p>
                    </div>

                    <span
                      className={`order-status status-${order.status}`}
                    >
                      {getStatusLabel(order.status)}
                    </span>
                  </div>

                  <div className="order-card-products">
                    {order.items?.map((item) => (
                      <div
                        className="order-card-product"
                        key={item.id}
                      >
                        <img
                          src={item.imageUrl}
                          alt={item.product_title}
                        />
                        <div>
                          <strong>{item.product_title}</strong>
                          <span>Quantity: {item.quantity}</span>
                          <span>
                            ₹{Number(
                              item.price
                            ).toLocaleString('en-IN')}
                          </span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="order-card-footer">
                    <div>
                      <span>Total Amount</span>
                      <strong>
                        ₹{Number(
                          order.total_amount
                        ).toLocaleString('en-IN')}
                      </strong>
                    </div>

                    <button
                      type="button"
                      className="order-details-button"
                      onClick={() => toggleOrder(order.id)}
                    >
                      {expandedOrder === order.id
                        ? 'Hide Details'
                        : 'Track Order'}
                      {expandedOrder === order.id
                        ? <FiChevronUp />
                        : <FiChevronDown />}
                    </button>
                  </div>

                  {expandedOrder === order.id && (
                    <div className="order-expanded-details">
                      <div className="order-detail-grid">
                        <div>
                          <span>Payment Method</span>
                          <strong>
                            {order.payment_method === 'COD'
                              ? 'Cash on Delivery'
                              : 'Online Payment'}
                          </strong>
                        </div>

                        <div>
                          <span>Assembly Preference</span>
                          <strong>
                            {order.assembly === 'SELF'
                              ? 'Self Assembly'
                              : 'Assisted Assembly'}
                          </strong>
                        </div>

                        <div className="order-address">
                          <span>Delivery Address</span>
                          <strong>{order.address}</strong>
                        </div>
                      </div>

                      <h3>Order Progress</h3>
                      <OrderTracker status={order.status} />

                      <h3>Product Status</h3>

                      <div className="order-item-statuses">
                        {order.items?.map((item) => (
                          <div
                            className="order-item-status"
                            key={item.id}
                          >
                            <span>{item.product_title}</span>
                            <span
                              className={`order-status status-${item.status}`}
                            >
                              {getStatusLabel(item.status)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}
        </section>
      )}
    </main>
  );
};

export default Cart;
