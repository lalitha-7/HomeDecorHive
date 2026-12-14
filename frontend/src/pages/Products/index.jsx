
import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { apiFetch } from '../../api';
import { FiSearch, FiX, FiSliders } from 'react-icons/fi';
import './index.css';

const categories = [
  'Living Room',
  'Bedroom',
  'Dining',
  'Wall Decor & Lighting',
  'Outdoor & Garden',
];

const Products = () => {
  const [searchParams, setSearchParams] = useSearchParams();

  const [products, setProducts] = useState([]);
  const [brands, setBrands] = useState([]);
  const [search, setSearch] = useState(searchParams.get('search') || '');
  const [category, setCategory] = useState(searchParams.get('category') || '');
  const [brand, setBrand] = useState(searchParams.get('brand') || '');
  const [ordering, setOrdering] = useState('');
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const pageSize = 12;

  useEffect(() => {
    const fetchBrands = async () => {
      try {
        const response = await apiFetch('/api/products/?page_size=100', {
          public: true,
        });

        if (!response.ok) {
          throw new Error('Unable to load brands.');
        }

        const data = await response.json();
        const allProducts = data.results || data;

        setBrands(
          [...new Set(allProducts.map((product) => product.brand))]
            .filter(Boolean)
            .sort()
        );
      } catch (err) {
        console.error(err.message);
      }
    };

    fetchBrands();
  }, []);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError('');

        const params = new URLSearchParams({
          page: String(page),
          page_size: String(pageSize),
        });

        if (search.trim()) params.set('search', search.trim());
        if (category) params.set('category', category);
        if (brand) params.set('brand', brand);
        if (ordering) params.set('ordering', ordering);

        const response = await apiFetch(
          `/api/products/?${params.toString()}`,
          {
            public: true,
          }
        );

        if (!response.ok) {
          throw new Error('Unable to load products.');
        }

        const data = await response.json();

        setProducts(data.results || data);
        setTotalPages(
          data.count !== undefined
            ? Math.max(1, Math.ceil(data.count / pageSize))
            : 1
        );
      } catch (err) {
        setError(err.message);
        setProducts([]);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [search, category, brand, ordering, page]);

  const updateFilters = (setter, value) => {
    setter(value);
    setPage(1);
  };

  const clearFilters = () => {
    setSearch('');
    setCategory('');
    setBrand('');
    setOrdering('');
    setPage(1);
    setSearchParams({});
  };

  const hasFilters = search || category || brand || ordering;

  return (
    <main className="products-page">
      <div className="products-heading">
        <p>EXPLORE OUR COLLECTION</p>
        <h1>All Products</h1>
        <span>Discover beautiful pieces for your home.</span>
      </div>

      <section className="products-toolbar">
        <div className="products-search">
          <FiSearch />
          <input
            type="text"
            placeholder="Search furniture, brands..."
            value={search}
            onChange={(e) => updateFilters(setSearch, e.target.value)}
          />
          {search && (
            <button
              type="button"
              onClick={() => updateFilters(setSearch, '')}
              aria-label="Clear search"
            >
              <FiX />
            </button>
          )}
        </div>

        <div className="products-filter-heading">
          <FiSliders />
          <span>Filter & Sort</span>
        </div>

        <div className="products-filter-controls">
          <select
            value={category}
            onChange={(e) => updateFilters(setCategory, e.target.value)}
          >
            <option value="">All Categories</option>
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={brand}
            onChange={(e) => updateFilters(setBrand, e.target.value)}
          >
            <option value="">All Brands</option>
            {brands.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>

          <select
            value={ordering}
            onChange={(e) => updateFilters(setOrdering, e.target.value)}
          >
            <option value="">Default Sorting</option>
            <option value="price">Price: Low to High</option>
            <option value="-price">Price: High to Low</option>
            <option value="-rating">Highest Rated</option>
          </select>

          {hasFilters && (
            <button
              type="button"
              className="clear-filters"
              onClick={clearFilters}
            >
              Clear All <FiX />
            </button>
          )}
        </div>
      </section>

      <div className="products-results-heading">
        <p>
          {loading
            ? 'Loading products...'
            : `${products.length} products on this page`}
        </p>
      </div>

      {loading ? (
        <div className="products-message">Loading products...</div>
      ) : error ? (
        <div className="products-message">{error}</div>
      ) : products.length === 0 ? (
        <div className="products-empty">
          <h2>No products found</h2>
          <p>Try changing your search or filters.</p>
          <button type="button" onClick={clearFilters}>
            View All Products
          </button>
        </div>
      ) : (
        <>
          <div className="products-grid">
            {products.map((product) => (
              <Link
                to={`/products/${product.id}`}
                className="product-card"
                key={product.id}
              >
                <div className="product-image-container">
                  <img
                    src={product.imageUrl}
                    alt={product.title}
                    className="product-image"
                  />
                </div>

                <div className="product-card-details">
                  <p className="product-brand">{product.brand}</p>
                  <h3>{product.title}</h3>

                  <div className="product-rating">
                    <span>★</span>
                    {product.rating} ({product.total_reviews} reviews)
                  </div>

                  <p className="product-price">
                    ₹{Number(product.price).toLocaleString('en-IN')}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          {totalPages > 1 && (
            <div className="products-pagination">
              <button
                type="button"
                disabled={page === 1}
                onClick={() => setPage((current) => current - 1)}
              >
                Previous
              </button>

              <span>
                Page {page} of {totalPages}
              </span>

              <button
                type="button"
                disabled={page === totalPages}
                onClick={() => setPage((current) => current + 1)}
              >
                Next
              </button>
            </div>
          )}
        </>
      )}
    </main>
  );
};

export default Products;
