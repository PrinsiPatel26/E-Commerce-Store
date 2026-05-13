import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Twitter, Facebook } from 'lucide-react';
import { Button } from '../ui/Button';
import { Input } from '../ui/Input';
export function Footer() {
  return (
    <footer className="footer-main">
      <div className="container-aura">
        <div className="row gy-5 mb-5">
          {/* Brand */}
          <div className="col-12 col-md-6 col-lg-3">
            <h3 className="fs-4 fw-bold font-serif mb-4">AURA.</h3>
            <p
              className="text-muted-light small mb-4"
              style={{
                maxWidth: '20rem'
              }}>
              
              Curated essentials for the modern lifestyle. Quality materials,
              ethical production, timeless design.
            </p>
            <div className="d-flex gap-3">
              <a
                href="#"
                className="text-muted-light text-white-hover transition-colors">
                
                <Instagram
                  style={{
                    width: '1.25rem',
                    height: '1.25rem'
                  }} />
                
              </a>
              <a
                href="#"
                className="text-muted-light text-white-hover transition-colors">
                
                <Twitter
                  style={{
                    width: '1.25rem',
                    height: '1.25rem'
                  }} />
                
              </a>
              <a
                href="#"
                className="text-muted-light text-white-hover transition-colors">
                
                <Facebook
                  style={{
                    width: '1.25rem',
                    height: '1.25rem'
                  }} />
                
              </a>
            </div>
          </div>

          {/* Shop */}
          <div className="col-12 col-md-6 col-lg-3">
            <h4 className="small fw-semibold text-uppercase tracking-wider mb-4">
              Shop
            </h4>
            <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
              <li>
                <Link to="/shop?category=Apparel" className="footer-link">
                  Apparel
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Accessories" className="footer-link">
                  Accessories
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Home" className="footer-link">
                  Home Goods
                </Link>
              </li>
              <li>
                <Link to="/shop?category=Electronics" className="footer-link">
                  Electronics
                </Link>
              </li>
              <li>
                <Link to="/shop" className="footer-link">
                  All Products
                </Link>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div className="col-12 col-md-6 col-lg-3">
            <h4 className="small fw-semibold text-uppercase tracking-wider mb-4">
              Support
            </h4>
            <ul className="list-unstyled d-flex flex-column gap-3 mb-0">
              <li>
                <a href="#" className="footer-link">
                  FAQ
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Shipping & Returns
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Care Guide
                </a>
              </li>
              <li>
                <a href="#" className="footer-link">
                  Contact Us
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div className="col-12 col-md-6 col-lg-3">
            <h4 className="small fw-semibold text-uppercase tracking-wider mb-4">
              Newsletter
            </h4>
            <p className="text-muted-light small mb-3">
              Subscribe to receive updates, access to exclusive deals, and more.
            </p>
            <form
              className="d-flex flex-column gap-2"
              onSubmit={(e) => e.preventDefault()}>
              
              <Input
                type="email"
                placeholder="Enter your email address"
                className="bg-ink-light border-0 text-white"
                style={{
                  backgroundColor: 'var(--ink-light)'
                }} />
              
              <Button variant="secondary" fullWidth>
                Subscribe
              </Button>
            </form>
          </div>
        </div>

        <div
          className="border-top border-gray-800 pt-4 d-flex flex-column flex-md-row justify-content-between align-items-center"
          style={{
            borderColor: '#333'
          }}>
          
          <p className="text-muted-light small mb-3 mb-md-0">
            © {new Date().getFullYear()} Aura Store. All rights reserved.
          </p>
          <div className="d-flex gap-4">
            <a href="#" className="footer-link">
              Privacy Policy
            </a>
            <a href="#" className="footer-link">
              Terms of Service
            </a>
          </div>
        </div>
      </div>
    </footer>);

}