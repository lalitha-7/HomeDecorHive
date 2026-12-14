
import { useCallback, useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiPackage,
  FiRefreshCw,
  FiMapPin,
  FiCalendar,
  FiUser,
  FiCreditCard,
  FiTool,
  FiTruck,
  FiCheckCircle,
  FiClock,
} from 'react-icons/fi';
import { ClipLoader } from 'react-spinners';
import { apiFetch } from '../../api';
import './index.css';

const statusOptions = [
  { value: 'placed', label: 'Placed' },
  { value: 'shipped', label: 'Shipped' },
  { value: 'delivered', label: 'Delivered' },
  { value: 'cancelled', label: 'Cancelled' },
];

const SellerOrders = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [updatingId, setUpdatingId] = useState(null);
  const [successMessage, setSuccessMessage] = useState('');
  const [selectedStatuses, setSelectedStatuses] = useState({});

  const fetchOrders = useCallback(async () => {
    setLoading(true);
    setError('');

    try {
      const response = await apiFetch('/api/seller/orders/');

      if (!response.ok) {
        throw new Error('Unable to fetch seller orders.');
      }

      const data = await response.json();
      const items = Array.isArray(data) ? data : data.results || [];

      setOrders(items);

      const initialStatuses = {};

      items.forEach((item) => {
        initialStatuses[item.id] = item.status;
      });

      setSelectedStatuses(initialStatuses);
    } catch (err) {
      setError(err.message || 'Something went wrong.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchOrders();
  }, [fetchOrders]);

  const groupedOrders = useMemo(() => {
    const groups = {};

    orders.forEach((item) => {
      if (!groups[item.order_id]) {
        groups[item.order_id] = {
          order_id: item.order_id,
          customer_name: item.customer_name,
          customer_email: item.customer_email,
          order_date: item.order_date,
          address: item.address,
          payment_method: item.payment_method,
          assembly: item.assembly,
          items: [],
        };
      }

      groups[item.order_id].items.push(item);
    });

    return Object.values(groups);
  }, [orders]);

  const handleStatusChange = (itemId, status) => {
    setSelectedStatuses((previous) => ({
      ...previous,
      [itemId]: status,
    }));

    setSuccessMessage('');
  };

  const updateStatus = async (itemId) => {
    const status = selectedStatuses[itemId];

    setUpdatingId(itemId);
    setError('');
    setSuccessMessage('');

    try {
      const response = await apiFetch(
        `/api/seller/orders/${itemId}/status/`,
        {
          method: 'PATCH',
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          data.status?.[0] ||
          data.detail ||
          'Unable to update order status.'
        );
      }

      setOrders((previous) =>
        previous.map((item) =>
          item.id === itemId ? { ...item, status } : item
        )
      );

      setSuccessMessage(`Order item status updated to ${status}.`);
    } catch (err) {
      setError(err.message || 'Status update failed.');
      await fetchOrders();
    } finally {
      setUpdatingId(null);
    }
  };

  const formatDate = (date) => {
    if (!date) return 'Not available';

    return new Date(date).toLocaleString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  if (loading) {
    return (
      <div className="seller-orders-loading">
        <ClipLoader size={40} />
        <p>Loading your orders...</p>
      </div>
    );
  }

  return (
    <div className="seller-orders-page">
      <div className="seller-orders-header">
        <div>
          <span className="seller-orders-eyebrow">SELLER PANEL</span>
          <h1>Manage Orders</h1>
          <p>View customer orders and update the status of your products.</p>
        </div>

        <div className="seller-orders-actions">
          <button
            type="button"
            className="seller-refresh-btn"
            onClick={fetchOrders}
          >
            <FiRefreshCw />
            Refresh
          </button>

          <Link to="/seller/dashboard" className="seller-back-link">
            Dashboard
          </Link>
        </div>
      </div>

      <div className="seller-orders-summary">
        <div className="seller-order-summary-card">
          <FiPackage />
          <div>
            <span>Total Items</span>
            <strong>{orders.length}</strong>
          </div>
        </div>

        <div className="seller-order-summary-card">
          <FiClock />
          <div>
            <span>Placed</span>
            <strong>
              {orders.filter((item) => item.status === 'placed').length}
            </strong>
          </div>
        </div>

        <div className="seller-order-summary-card">
          <FiTruck />
          <div>
            <span>Shipped</span>
            <strong>
              {orders.filter((item) => item.status === 'shipped').length}
            </strong>
          </div>
        </div>

        <div className="seller-order-summary-card">
          <FiCheckCircle />
          <div>
            <span>Delivered</span>
            <strong>
              {orders.filter((item) => item.status === 'delivered').length}
            </strong>
          </div>
        </div>
      </div>

      {error && <div className="seller-orders-error">{error}</div>}

      {successMessage && (
        <div className="seller-orders-success">{successMessage}</div>
      )}

      {groupedOrders.length === 0 ? (
        <div className="seller-orders-empty">
          <FiPackage />
          <h2>No orders yet</h2>
          <p>Orders containing your products will appear here.</p>
        </div>
      ) : (
        <div className="seller-order-list">
          {groupedOrders.map((order) => (
            <section className="seller-order-card" key={order.order_id}>
              <div className="seller-order-card-header">
                <div>
                  <span>ORDER</span>
                  <h2>#{order.order_id}</h2>
                </div>

                <div className="seller-order-date">
                  <FiCalendar />
                  {formatDate(order.order_date)}
                </div>
              </div>

              <div className="seller-order-customer">
                <div>
                  <FiUser />
                  <span>
                    <strong>{order.customer_name}</strong>
                    {order.customer_email && (
                      <small>{order.customer_email}</small>
                    )}
                  </span>
                </div>

                <div>
                  <FiCreditCard />
                  <span>
                    <strong>Payment</strong>
                    <small>
                      {order.payment_method === 'COD'
                        ? 'Cash on Delivery'
                        : 'Online Payment'}
                    </small>
                  </span>
                </div>

                <div>
                  <FiTool />
                  <span>
                    <strong>Assembly</strong>
                    <small>
                      {order.assembly === 'SELF'
                        ? 'Self Assembly'
                        : 'Assisted Assembly'}
                    </small>
                  </span>
                </div>

                <div className="seller-order-address">
                  <FiMapPin />
                  <span>
                    <strong>Delivery Address</strong>
                    <small>{order.address}</small>
                  </span>
                </div>
              </div>

              <div className="seller-order-items">
                {order.items.map((item) => (
                  <div className="seller-order-item" key={item.id}>
                    <div className="seller-order-product">
                      {item.imageUrl ? (
                        <img src={item.imageUrl} alt={item.product_title} />
                      ) : (
                        <div className="seller-order-image-placeholder">
                          <FiPackage />
                        </div>
                      )}

                      <div>
                        <h3>{item.product_title}</h3>
                        <p>{item.brand}</p>
                        <p>{item.material}</p>
                        <span>Quantity: {item.quantity}</span>
                      </div>
                    </div>

                    <div className="seller-order-item-price">
                      ₹{Number(item.price).toLocaleString('en-IN')}
                    </div>

                    <div className="seller-order-status-control">
                      <label htmlFor={`status-${item.id}`}>
                        Item Status
                      </label>

                      <select
                        id={`status-${item.id}`}
                        value={selectedStatuses[item.id] || item.status}
                        onChange={(event) =>
                          handleStatusChange(item.id, event.target.value)
                        }
                      >
                        {statusOptions.map((option) => (
                          <option
                            value={option.value}
                            key={option.value}
                          >
                            {option.label}
                          </option>
                        ))}
                      </select>

                      <button
                        type="button"
                        onClick={() => updateStatus(item.id)}
                        disabled={
                          updatingId === item.id ||
                          selectedStatuses[item.id] === item.status
                        }
                      >
                        {updatingId === item.id
                          ? 'Updating...'
                          : 'Update Status'}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
};

export default SellerOrders;
