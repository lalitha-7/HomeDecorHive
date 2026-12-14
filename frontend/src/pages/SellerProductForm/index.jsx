
import { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { FiArrowLeft, FiSave } from 'react-icons/fi';
import { apiFetch } from '../../api';
import './index.css';

const initialForm = {
  title: '',
  brand: '',
  material: '',
  dimensions: '',
  category: 'Living Room',
  price: '',
  imageUrl: '',
  rating: '0',
  total_reviews: '0',
  availability: true,
  is_limited: false,
};

const categories = [
  'Living Room',
  'Bedroom',
  'Dining',
  'Wall Decor & Lighting',
  'Outdoor & Garden',
];

const SellerProductForm = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditing = Boolean(id);

  const [form, setForm] = useState(initialForm);
  const [loading, setLoading] = useState(isEditing);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isEditing) return;

    const fetchProduct = async () => {
      try {
        const response = await apiFetch(`/api/seller/products/${id}/`);
        const data = await response.json();

        if (!response.ok) {
          throw new Error(
            data.detail || data.error || 'Unable to load product.'
          );
        }

        setForm({
          title: data.title ?? '',
          brand: data.brand ?? '',
          material: data.material ?? '',
          dimensions: data.dimensions ?? '',
          category: data.category ?? 'Living Room',
          price: data.price ?? '',
          imageUrl: data.imageUrl ?? '',
          rating: data.rating ?? '0',
          total_reviews: data.total_reviews ?? '0',
          availability: data.availability ?? true,
          is_limited: data.is_limited ?? false,
        });
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id, isEditing]);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;

    setForm((current) => ({
      ...current,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    try {
      setSaving(true);
      setError('');

      const payload = {
        ...form,
        price: Number(form.price),
        rating: Number(form.rating),
        total_reviews: Number(form.total_reviews),
      };

      const response = await apiFetch(
        isEditing
          ? `/api/seller/products/${id}/`
          : '/api/seller/products/',
        {
          method: isEditing ? 'PATCH' : 'POST',
          body: JSON.stringify(payload),
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const message = typeof data === 'object'
          ? Object.entries(data)
              .map(([field, messages]) =>
                `${field}: ${Array.isArray(messages) ? messages.join(', ') : messages}`
              )
              .join('\n')
          : 'Unable to save product.';

        throw new Error(message || 'Unable to save product.');
      }

      navigate('/seller/products');
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return (
      <div className="seller-form-message">
        Loading product details...
      </div>
    );
  }

  return (
    <main className="seller-product-form-page">
      <Link to="/seller/products" className="seller-form-back">
        <FiArrowLeft /> Back to My Products
      </Link>

      <div className="seller-product-form-heading">
        <p>SELLER PANEL</p>
        <h1>{isEditing ? 'Edit Product' : 'Add New Product'}</h1>
        <span>
          {isEditing
            ? 'Update the details of your product.'
            : 'Enter the details to add a product to your store.'}
        </span>
      </div>

      {error && (
        <div className="seller-form-error" role="alert">
          {error}
        </div>
      )}

      <form className="seller-product-form" onSubmit={handleSubmit}>
        <div className="seller-form-grid">
          <div className="seller-form-field">
            <label htmlFor="title">Product Title *</label>
            <input
              id="title"
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter product title"
              required
            />
          </div>

          <div className="seller-form-field">
            <label htmlFor="brand">Brand *</label>
            <input
              id="brand"
              name="brand"
              value={form.brand}
              onChange={handleChange}
              placeholder="Enter brand"
              required
            />
          </div>

          <div className="seller-form-field">
            <label htmlFor="material">Material *</label>
            <input
              id="material"
              name="material"
              value={form.material}
              onChange={handleChange}
              placeholder="Enter material"
              required
            />
          </div>

          <div className="seller-form-field">
            <label htmlFor="dimensions">Dimensions *</label>
            <input
              id="dimensions"
              name="dimensions"
              value={form.dimensions}
              onChange={handleChange}
              placeholder="Example: 120 x 60 x 75 cm"
              required
            />
          </div>

          <div className="seller-form-field">
            <label htmlFor="category">Category *</label>
            <select
              id="category"
              name="category"
              value={form.category}
              onChange={handleChange}
              required
            >
              {categories.map((category) => (
                <option value={category} key={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>

          <div className="seller-form-field">
            <label htmlFor="price">Price (₹) *</label>
            <input
              id="price"
              name="price"
              type="number"
              min="0.01"
              step="0.01"
              value={form.price}
              onChange={handleChange}
              placeholder="Enter price"
              required
            />
          </div>

          <div className="seller-form-field seller-form-full">
            <label htmlFor="imageUrl">Product Image URL *</label>
            <input
              id="imageUrl"
              name="imageUrl"
              type="url"
              value={form.imageUrl}
              onChange={handleChange}
              placeholder="https://example.com/product-image.jpg"
              required
            />
          </div>

          <div className="seller-form-field">
            <label htmlFor="rating">Rating</label>
            <input
              id="rating"
              name="rating"
              type="number"
              min="0"
              max="5"
              step="0.1"
              value={form.rating}
              onChange={handleChange}
            />
          </div>

          <div className="seller-form-field">
            <label htmlFor="total_reviews">Total Reviews</label>
            <input
              id="total_reviews"
              name="total_reviews"
              type="number"
              min="0"
              step="1"
              value={form.total_reviews}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="seller-form-options">
          <label>
            <input
              type="checkbox"
              name="availability"
              checked={form.availability}
              onChange={handleChange}
            />
            Product is available
          </label>

          <label>
            <input
              type="checkbox"
              name="is_limited"
              checked={form.is_limited}
              onChange={handleChange}
            />
            Add to Limited Collection
          </label>
        </div>

        <div className="seller-form-actions">
          <Link to="/seller/products">Cancel</Link>

          <button type="submit" disabled={saving}>
            <FiSave />
            {saving
              ? 'Saving...'
              : isEditing
                ? 'Update Product'
                : 'Add Product'}
          </button>
        </div>
      </form>
    </main>
  );
};

export default SellerProductForm;
