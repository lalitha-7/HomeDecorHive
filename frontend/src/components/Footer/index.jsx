
import { Link } from 'react-router-dom';
import {
  FiInstagram,
  FiFacebook,
  FiTwitter,
  FiMail,
  FiArrowUpRight
} from 'react-icons/fi';
import './index.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-main">
          <div className="footer-brand">
            <Link to="/" className="footer-logo">
              HomeDecor<span>Hive</span>
            </Link>
            <p>
              Thoughtfully selected furniture and decor to make
              every corner of your home feel special.
            </p>

            <div className="footer-socials">
              <a href="https://instagram.com" target="_blank" rel="noreferrer" aria-label="Instagram">
                <FiInstagram />
              </a>
              <a href="https://facebook.com" target="_blank" rel="noreferrer" aria-label="Facebook">
                <FiFacebook />
              </a>
              <a href="https://twitter.com" target="_blank" rel="noreferrer" aria-label="Twitter">
                <FiTwitter />
              </a>
            </div>
          </div>

          <div className="footer-links">
            <div className="footer-column">
              <h3>Explore</h3>
              <Link to="/">Home</Link>
              <Link to="/products">Shop All</Link>
              <Link to="/limited">Limited Collection</Link>
              <Link to="/products?category=Living%20Room">Living Room</Link>
              <Link to="/products?category=Bedroom">Bedroom</Link>
            </div>

            <div className="footer-column">
              <h3>Customer Care</h3>
              <Link to="/orders">My Orders</Link>
              <Link to="/cart">Shopping Cart</Link>
              <a href="mailto:support@homedecorhive.com">Contact Us</a>
              <a href="mailto:support@homedecorhive.com">Help & Support</a>
            </div>

            <div className="footer-column footer-newsletter">
              <h3>Stay Inspired</h3>
              <p>Discover beautiful ideas for your living space.</p>
              <a href="mailto:support@homedecorhive.com" className="footer-contact">
                Get in touch <FiArrowUpRight />
              </a>
              <p className="footer-email">
                <FiMail /> support@homedecorhive.com
              </p>
            </div>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} HomeDecorHive. All rights reserved.</p>
          <p>Designed with love for beautiful homes.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
