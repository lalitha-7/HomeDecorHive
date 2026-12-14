
import { useState } from 'react';
import { useCart } from '../../context/CartContext';
import { Link, useNavigate } from 'react-router-dom';
import {
  FiSearch,
  FiUser,
  FiShoppingBag,
  FiMenu,
  FiX,
  FiGrid,
  FiPackage,
  FiClipboard,
  FiLogOut,
  FiHelpCircle,
  FiChevronDown,
  FiInfo,
  FiMail,
} from 'react-icons/fi';
import { useAuth } from '../../context/AuthContext';
import './index.css';

const Navbar = () => {
  const { cartCount } = useCart();
  const [menuOpen, setMenuOpen] = useState(false);
  const [supportOpen, setSupportOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchValue, setSearchValue] = useState('');

  const { isAuthenticated, userType, logout } = useAuth();
  const navigate = useNavigate();

  const isSeller = isAuthenticated && userType === 'seller';

  const closeMenu = () => {
    setMenuOpen(false);
    setSupportOpen(false);
  };

  const handleLogout = async () => {
    await logout();
    closeMenu();
    setSearchOpen(false);
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();

    if (searchValue.trim()) {
      navigate(`/products?search=${encodeURIComponent(searchValue.trim())}`);
      setSearchValue('');
      setSearchOpen(false);
      closeMenu();
    }
  };

  if (isSeller) {
    return (
      <header className="seller-navbar">
        <div className="seller-navbar-container">
          <Link
            to="/seller/dashboard"
            className="seller-navbar-logo"
            onClick={closeMenu}
          >
            HomeDecor<span>Hive</span>
            <small>SELLER</small>
          </Link>

          <nav className={`seller-navbar-links ${menuOpen ? 'active' : ''}`}>
            <Link to="/seller/dashboard" onClick={closeMenu}>
              <FiGrid />
              Dashboard
            </Link>

            <Link to="/seller/products" onClick={closeMenu}>
              <FiPackage />
              Products
            </Link>

            <Link to="/seller/orders" onClick={closeMenu}>
              <FiClipboard />
              Orders
            </Link>

            <div className="seller-support">
              <button
                type="button"
                className="seller-support-toggle"
                onClick={() => setSupportOpen(!supportOpen)}
              >
                <FiHelpCircle />
                Help & Support
                <FiChevronDown className={supportOpen ? 'rotated' : ''} />
              </button>

              {supportOpen && (
                <div className="seller-support-dropdown">
                  <Link to="/about" onClick={closeMenu}>
                    <FiInfo />
                    About Us
                  </Link>

                  <Link to="/contact" onClick={closeMenu}>
                    <FiMail />
                    Contact Us
                  </Link>
                </div>
              )}
            </div>

            <button
              type="button"
              className="seller-mobile-logout"
              onClick={handleLogout}
            >
              <FiLogOut />
              Logout
            </button>
          </nav>

          <div className="seller-navbar-actions">
            <span className="seller-account-label">
              <FiUser />
              Seller Account
            </span>

            <button
              type="button"
              className="seller-navbar-logout"
              onClick={handleLogout}
            >
              <FiLogOut />
              Logout
            </button>

            <button
              type="button"
              className="seller-navbar-menu"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle seller navigation"
            >
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="navbar">
      <div className="navbar-container">
        <Link to="/" className="navbar-logo" onClick={closeMenu}>
          HomeDecor<span>Hive</span>
        </Link>

        <nav className={`navbar-links ${menuOpen ? 'active' : ''}`}>
          <Link to="/" onClick={closeMenu}>Home</Link>
          <Link to="/products" onClick={closeMenu}>Products</Link>
          <Link to="/limited" onClick={closeMenu}>Limited Collection</Link>
          <Link to="/about" onClick={closeMenu}>About Us</Link>
          <Link to="/contact" onClick={closeMenu}>Contact Us</Link>

          {!isAuthenticated ? (
            <>
              <Link to="/login" className="mobile-login" onClick={closeMenu}>
                Login
              </Link>

              <Link to="/register" className="mobile-register" onClick={closeMenu}>
                Register
              </Link>
            </>
          ) : (
            <button
              type="button"
              className="mobile-login"
              onClick={handleLogout}
            >
              Logout
            </button>
          )}
        </nav>

        <div className="navbar-actions">
          <button
            type="button"
            className="navbar-icon"
            onClick={() => setSearchOpen(!searchOpen)}
            aria-label="Toggle search"
          >
            <FiSearch />
          </button>

          <Link
            to={isAuthenticated ? '/' : '/login'}
            className="navbar-icon"
            aria-label="Account"
          >
            <FiUser />
          </Link>

          <Link
            to="/cart"
            className="navbar-icon navbar-cart-icon"
            aria-label={`Shopping cart with ${cartCount} items`}
          >
            <FiShoppingBag />
            {cartCount > 0 && (
              <span className="navbar-cart-count">
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </Link>

          {isAuthenticated && (
            <button
              type="button"
              className="navbar-logout"
              onClick={handleLogout}
            >
              Logout
            </button>
          )}

          <button
            type="button"
            className="navbar-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Toggle navigation menu"
          >
            {menuOpen ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {searchOpen && (
        <form className="navbar-search" onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search furniture and home decor..."
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            autoFocus
          />
          <button type="submit">Search</button>
        </form>
      )}
    </header>
  );
};

export default Navbar;
