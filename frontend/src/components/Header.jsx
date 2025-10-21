import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';

/**
 * Header Component
 * Displays the application title and navigation bar
 */
const Header = () => {
  const location = useLocation();

  return (
    <header className="header">
      <div className="container">
        <div className="header-content">
          <div>
            <h1 className="logo">📚 Book Store</h1>
            <p className="tagline">Manage your book collection with ease</p>
          </div>
          <nav className="navigation">
            <Link 
              to="/" 
              className={`nav-link ${location.pathname === '/' ? 'active' : ''}`}
            >
              🏠 Home
            </Link>
            <Link 
              to="/collection" 
              className={`nav-link ${location.pathname === '/collection' ? 'active' : ''}`}
            >
              📚 Collection
            </Link>
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
