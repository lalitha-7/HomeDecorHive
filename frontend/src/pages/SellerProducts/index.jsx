
import { useCallback, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiPlus,
  FiEdit2,
  FiTrash2,
  FiPackage,
  FiRefreshCw,
} from 'react-icons/fi';
import { apiFetch } from '../../api';
import './index.css';

const SellerProducts = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const fetchProducts = useCallback(async () => {
    try {
      setLoading(true);
      setError('');

      const response = await apiFetch('/api/seller/products/');
      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.detail || data.error || 'Unable to load products.'
        );
      }

      setProducts(
        Array.isArray(data) ? data : data.results || []
      );
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchProducts();
  }, [fetchProducts]);

  const deleteProduct = async (id) => {
    const confirmed = window.confirm(
      'Are you sure you want to delete this product?'
    );

    if (!confirmed) return;

    try {
      const response = await apiFetch(
        `/api/seller/products/${id}/`,
        { method: 'DELETE' }
      );

      if (!response.ok) {
        const data = await response.json().catch(() => ({}));
        throw new Error(
          data.detail || data.error || 'Unable to delete product.'
        );
      }

      setProducts((current) =>
        current.filter((product) => product.id !== id)
      );
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <main className="seller-products-page">
      <div className="seller-products-header">
        <div>
          <p className="seller-products-eyebrow">SELLER PANEL</p>
          <h1>My Products</h1>
          <p>Manage your HomeDecorHive product collection.</p>
        </div>

        <Link
          to="/seller/products/new"
          className="seller-add-product-button"
        >
          <FiPlus /> Add New Product
        </Link>
      </div>

      <div className="seller-products-toolbar">
        <div>
          <FiPackage />
          <span>{products.length} Products</span>
        </div>

        <button type="button" onClick={fetchProducts}>
          <FiRefreshCw /> Refresh
        </button>
      </div>

      {loading ? (
        <div className="seller-products-message">
          Loading your products...
        </div>
      ) : error ? (
        <div className="seller-products-message seller-products-error">
          <p>{error}</p>
          <button type="button" onClick={fetchProducts}>
            Try Again
          </button>
        </div>
      ) : products.length === 0 ? (
        <div className="seller-products-empty">
          <FiPackage />
          <h2>No Products Yet</h2>
          <p>Start adding products to your store.</p>
          <Link to="/seller/products/new">
            Add Your First Product
          </Link>
        </div>
      ) : (
        <div className="seller-products-table-wrapper">
          <table className="seller-products-table">
            <thead>
              <tr>
                <th>Product</th>
                <th>Category</th>
                <th>Price</th>
                <th>Availability</th>
                <th>Collection</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="seller-product-info">
                      <img
                        src={product.imageUrl}
                        alt={product.title}
                      />
                      <div>
                        <strong>{product.title}</strong>
                        <span>{product.brand}</span>
                      </div>
                    </div>
                  </td>

                  <td>{product.category}</td>

                  <td>
                    ₹{Number(product.price).toLocaleString('en-IN')}
                  </td>

                  <td>
                    <span
                      className={`seller-product-status ${
                        product.availability
                          ? 'seller-status-available'
                          : 'seller-status-unavailable'
                      }`}
                    >
                      {product.availability ? 'Available' : 'Unavailable'}
                    </span>
                  </td>

                  <td>
                    {product.is_limited ? 'Limited' : 'Regular'}
                  </td>

                  <td>
                    <div className="seller-product-actions">
                      <Link
                        to={`/seller/products/${product.id}/edit`}
                        aria-label="Edit product"
                        title="Edit product"
                      >
                        <FiEdit2 />
                      </Link>

                      <button
                        type="button"
                        onClick={() => deleteProduct(product.id)}
                        aria-label="Delete product"
                        title="Delete product"
                      >
                        <FiTrash2 />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </main>
  );
};

export default SellerProducts;
