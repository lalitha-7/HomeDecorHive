
import { useEffect, useState } from 'react';
import {
  FiPackage,
  FiCheckCircle,
  FiShoppingBag,
  FiClock,
  FiTruck,
  FiBox,
  FiRefreshCw,
} from 'react-icons/fi';
import { apiFetch } from '../../api';
import './index.css';

const SellerDashboard = () => {
  const [dashboard, setDashboard] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError('');

      const response = await apiFetch('/api/seller/dashboard/');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail ||
          data.error ||
          'Unable to load seller dashboard.'
        );
      }

      setDashboard(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const stats = dashboard
    ? [
        {
          title: 'Total Products',
          value: dashboard.total_products,
          icon: <FiPackage />,
          className: 'seller-stat-blue',
        },
        {
          title: 'Available Products',
          value: dashboard.available_products,
          icon: <FiCheckCircle />,
          className: 'seller-stat-green',
        },
        {
          title: 'Total Order Items',
          value: dashboard.total_order_items,
          icon: <FiShoppingBag />,
          className: 'seller-stat-purple',
        },
        {
          title: 'Pending Orders',
          value: dashboard.pending_order_items,
          icon: <FiClock />,
          className: 'seller-stat-orange',
        },
        {
          title: 'Shipped Orders',
          value: dashboard.shipped_order_items,
          icon: <FiTruck />,
          className: 'seller-stat-cyan',
        },
        {
          title: 'Delivered Orders',
          value: dashboard.delivered_order_items,
          icon: <FiBox />,
          className: 'seller-stat-dark-green',
        },
      ]
    : [];

  if (loading) {
    return (
      <div className="seller-dashboard-message">
        Loading seller dashboard...
      </div>
    );
  }

  if (error) {
    return (
      <div className="seller-dashboard-message">
        <h2>Unable to load dashboard</h2>
        <p>{error}</p>
        <button type="button" onClick={fetchDashboard}>
          <FiRefreshCw /> Try Again
        </button>
      </div>
    );
  }

  return (
    <main className="seller-dashboard-page">
      <div className="seller-dashboard-header">
        <div>
          <p className="seller-dashboard-eyebrow">SELLER PANEL</p>
          <h1>Seller Dashboard</h1>
          <p className="seller-dashboard-subtitle">
            Manage your products and keep track of your customer orders.
          </p>
        </div>

        <button
          type="button"
          className="seller-refresh-button"
          onClick={fetchDashboard}
        >
          <FiRefreshCw />
          Refresh
        </button>
      </div>

      <section className="seller-stats-grid">
        {stats.map((stat) => (
          <div className="seller-stat-card" key={stat.title}>
            <div className={`seller-stat-icon ${stat.className}`}>
              {stat.icon}
            </div>
            <div>
              <p>{stat.title}</p>
              <h2>{stat.value ?? 0}</h2>
            </div>
          </div>
        ))}
      </section>

      <section className="seller-dashboard-welcome">
        <div>
          <h2>Welcome to HomeDecorHive Seller Panel</h2>
          <p>
            Manage your product collection, monitor customer orders,
            and keep your store up to date from one place.
          </p>
        </div>
        <FiShoppingBag className="seller-welcome-icon" />
      </section>
    </main>
  );
};

export default SellerDashboard;
