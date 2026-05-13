import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ShoppingCartIcon,
  SearchIcon,
  UserIcon,
  MenuIcon,
  XIcon } from
'lucide-react';
import { useCart } from '../../context/CartContext';
export function Header() {
  const { itemCount, toggleDrawer } = useCart();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 0);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);
  const navLinks = [
  {
    name: 'Home',
    path: '/'
  },
  {
    name: 'Shop',
    path: '/shop'
  },
  {
    name: 'Categories',
    path: '/shop?category=all'
  }];

  return (
    <header className={`header-main ${isScrolled ? 'scrolled' : ''}`}>
      <div className="container-aura">
        <div className="d-flex align-items-center justify-content-between">
          {/* Mobile Menu Button */}
          <div className="d-flex align-items-center d-lg-none">
            <button
              onClick={() => setIsMobileMenuOpen(true)}
              className="icon-btn ms-n2">
              
              <MenuIcon
                style={{
                  width: '1.5rem',
                  height: '1.5rem'
                }} />
              
            </button>
          </div>

          {/* Logo */}
          <div className="flex-grow-1 flex-lg-grow-0 d-flex justify-content-center justify-content-lg-start">
            <Link to="/" className="header-logo">
              AURA.
            </Link>
          </div>

          {/* Desktop Nav */}
          <nav className="d-none d-lg-flex align-items-center gap-4">
            {navLinks.map((link) =>
            <Link key={link.name} to={link.path} className="nav-link-custom">
                {link.name}
              </Link>
            )}
          </nav>

          {/* Icons */}
          <div className="d-flex align-items-center gap-3 gap-lg-4">
            <button className="icon-btn d-none d-sm-block">
              <SearchIcon
                style={{
                  width: '1.25rem',
                  height: '1.25rem'
                }} />
              
            </button>
            <button className="icon-btn d-none d-sm-block">
              <UserIcon
                style={{
                  width: '1.25rem',
                  height: '1.25rem'
                }} />
              
            </button>
            <button
              onClick={() => toggleDrawer(true)}
              className="icon-btn position-relative p-1">
              
              <ShoppingCartIcon
                style={{
                  width: '1.25rem',
                  height: '1.25rem'
                }} />
              
              {itemCount > 0 && <span className="cart-badge">{itemCount}</span>}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu Overlay */}
      {isMobileMenuOpen &&
      <div className="d-lg-none">
          <div
          className="mobile-menu-overlay"
          onClick={() => setIsMobileMenuOpen(false)} />
        
          <div className="mobile-menu">
            <div className="d-flex align-items-center justify-content-between p-3 border-bottom border-gray-100">
              <span className="fs-5 fw-bold font-serif">AURA.</span>
              <button
              onClick={() => setIsMobileMenuOpen(false)}
              className="icon-btn">
              
                <XIcon
                style={{
                  width: '1.5rem',
                  height: '1.5rem'
                }} />
              
              </button>
            </div>
            <nav className="flex-grow-1 p-4 d-flex flex-column gap-4 overflow-auto">
              {navLinks.map((link) =>
            <Link
              key={link.name}
              to={link.path}
              className="fs-5 fw-medium text-gray-900 text-decoration-none">
              
                  {link.name}
                </Link>
            )}
            </nav>
            <div className="p-4 border-top border-gray-100 d-flex flex-column gap-3">
              <button className="btn btn-link text-decoration-none text-gray-600 fw-medium d-flex align-items-center p-0 text-start">
                <UserIcon
                className="me-3"
                style={{
                  width: '1.25rem',
                  height: '1.25rem'
                }} />
              {' '}
                Account
              </button>
              <button className="btn btn-link text-decoration-none text-gray-600 fw-medium d-flex align-items-center p-0 text-start">
                <SearchIcon
                className="me-3"
                style={{
                  width: '1.25rem',
                  height: '1.25rem'
                }} />
              {' '}
                Search
              </button>
            </div>
          </div>
        </div>
      }
    </header>);

}