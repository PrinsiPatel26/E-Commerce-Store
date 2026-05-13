import React, { useEffect, useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  StarIcon,
  ChevronRightIcon,
  MinusIcon,
  PlusIcon,
  TruckIcon,
  RefreshCwIcon,
  ShieldCheckIcon } from
'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/Button';
import { products } from '../data/products';
export function ProductDetail() {
  const { id } = useParams<{
    id: string;
  }>();
  const navigate = useNavigate();
  const { addItem } = useCart();
  const product = products.find((p) => p.id === id);
  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState<string | undefined>(
    undefined
  );
  const [selectedColor, setSelectedColor] = useState<string | undefined>(
    undefined
  );
  useEffect(() => {
    if (product) {
      setSelectedImage(0);
      setQuantity(1);
      setSelectedSize(product.sizes?.[0]);
      setSelectedColor(product.colors?.[0]?.name);
    }
  }, [product]);
  if (!product) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex flex-col items-center justify-center">
        <h2 className="text-2xl font-serif font-bold mb-4">
          Product not found
        </h2>
        <Button onClick={() => navigate('/shop')}>Back to Shop</Button>
      </div>);

  }
  const handleAddToCart = () => {
    if (product.sizes && !selectedSize) {
      alert('Please select a size');
      return;
    }
    if (product.colors && !selectedColor) {
      alert('Please select a color');
      return;
    }
    addItem(product, quantity, selectedSize, selectedColor);
  };
  const relatedProducts = products.
  filter((p) => p.category === product.category && p.id !== product.id).
  slice(0, 4);
  return (
    <div
      className="min-vh-100 bg-white"
      style={{
        paddingTop: '6rem',
        paddingBottom: '5rem'
      }}>
      
      <div className="container-aura">
        {/* Breadcrumbs */}
        <nav className="d-flex small text-muted mb-5" aria-label="Breadcrumb">
          <ol className="breadcrumb mb-0 align-items-center">
            <li className="breadcrumb-item">
              <Link
                to="/"
                className="text-decoration-none text-muted text-gray-900-hover">
                
                Home
              </Link>
            </li>
            <li className="breadcrumb-item">
              <Link
                to={`/shop?category=${product.category}`}
                className="text-decoration-none text-muted text-gray-900-hover">
                
                {product.category}
              </Link>
            </li>
            <li
              className="breadcrumb-item active text-gray-900 fw-medium text-truncate"
              aria-current="page"
              style={{
                maxWidth: '200px'
              }}>
              
              {product.name}
            </li>
          </ol>
        </nav>

        <div className="row gx-lg-5 gx-xl-6">
          {/* Image Gallery */}
          <div className="col-12 col-lg-6 mb-5 mb-lg-0">
            <div className="d-flex flex-column-reverse flex-lg-row gap-3 gap-lg-4">
              {/* Thumbnails */}
              <div
                className="d-flex flex-lg-column gap-2 overflow-auto"
                style={{
                  width: '100%',
                  maxWidth: '100vw'
                }}>
                
                {product.images.map((img, idx) =>
                <button
                  key={idx}
                  onClick={() => setSelectedImage(idx)}
                  className={`product-thumbnail ${selectedImage === idx ? 'active' : ''}`}>
                  
                    <img
                    src={img}
                    alt={`${product.name} thumbnail ${idx + 1}`} />
                  
                  </button>
                )}
              </div>

              {/* Main Image */}
              <div className="product-detail-img-wrapper flex-grow-1">
                <motion.img
                  key={selectedImage}
                  initial={{
                    opacity: 0
                  }}
                  animate={{
                    opacity: 1
                  }}
                  transition={{
                    duration: 0.3
                  }}
                  src={product.images[selectedImage]}
                  alt={product.name} />
                
              </div>
            </div>
          </div>

          {/* Product Info */}
          <div className="col-12 col-lg-6 d-flex flex-column">
            <h1 className="display-6 font-serif fw-bold text-gray-900 mb-3">
              {product.name}
            </h1>

            <div className="d-flex align-items-center justify-content-between mb-4">
              <p className="fs-4 fw-medium text-gray-900 mb-0">
                ${product.price}
              </p>
              <div className="d-flex align-items-center">
                <div className="d-flex align-items-center">
                  {[...Array(5)].map((_, i) =>
                  <StarIcon
                    key={i}
                    className={
                    i < Math.floor(product.rating) ?
                    'text-yellow-500' :
                    'text-gray-300'
                    }
                    style={{
                      width: '1.25rem',
                      height: '1.25rem',
                      fill:
                      i < Math.floor(product.rating) ?
                      'currentColor' :
                      'none'
                    }} />

                  )}
                </div>
                <span className="ms-2 small text-muted">
                  {product.reviews} reviews
                </span>
              </div>
            </div>

            <div className="text-gray-600 mb-5 lh-lg small">
              <p className="mb-0">{product.description}</p>
            </div>

            <form className="mt-auto" onSubmit={(e) => e.preventDefault()}>
              {/* Colors */}
              {product.colors &&
              <div className="mb-4">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h3 className="small fw-medium text-gray-900 mb-0">
                      Color
                    </h3>
                    <span className="small text-muted">{selectedColor}</span>
                  </div>
                  <div className="d-flex align-items-center gap-2">
                    {product.colors.map((color) =>
                  <button
                    key={color.name}
                    onClick={() => setSelectedColor(color.name)}
                    className={`color-swatch ${selectedColor === color.name ? 'active' : ''}`}
                    style={{
                      backgroundColor: color.hex
                    }}
                    title={color.name}>
                    
                        <span className="visually-hidden">{color.name}</span>
                      </button>
                  )}
                  </div>
                </div>
              }

              {/* Sizes */}
              {product.sizes &&
              <div className="mb-5">
                  <div className="d-flex justify-content-between align-items-center mb-2">
                    <h3 className="small fw-medium text-gray-900 mb-0">Size</h3>
                    <button
                    type="button"
                    className="btn btn-link text-decoration-underline text-muted small p-0">
                    
                      Size Guide
                    </button>
                  </div>
                  <div className="row g-2">
                    {product.sizes.map((size) =>
                  <div className="col-auto" key={size}>
                        <button
                      onClick={() => setSelectedSize(size)}
                      className={`size-btn px-3 ${selectedSize === size ? 'active' : ''}`}
                      style={{
                        minWidth: '3rem'
                      }}>
                      
                          {size}
                        </button>
                      </div>
                  )}
                  </div>
                </div>
              }

              {/* Quantity & Add to Cart */}
              <div className="d-flex flex-column flex-sm-row gap-3 mb-5">
                <div
                  className="qty-stepper"
                  style={{
                    width: '100%',
                    maxWidth: '8rem'
                  }}>
                  
                  <button
                    type="button"
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}>
                    
                    <MinusIcon
                      style={{
                        width: '1rem',
                        height: '1rem'
                      }} />
                    
                  </button>
                  <span>{quantity}</span>
                  <button
                    type="button"
                    onClick={() => setQuantity(quantity + 1)}>
                    
                    <PlusIcon
                      style={{
                        width: '1rem',
                        height: '1rem'
                      }} />
                    
                  </button>
                </div>
                <Button
                  size="lg"
                  className="flex-grow-1"
                  onClick={handleAddToCart}>
                  
                  Add to Cart - ${(product.price * quantity).toFixed(2)}
                </Button>
              </div>

              {/* Value Props */}
              <div className="row g-3 border-top border-gray-200 pt-4">
                <div className="col-12 col-sm-6">
                  <div className="d-flex align-items-start">
                    <TruckIcon
                      className="text-muted mt-1 me-2"
                      style={{
                        width: '1.25rem',
                        height: '1.25rem'
                      }} />
                    
                    <div>
                      <h4 className="small fw-medium text-gray-900 mb-1">
                        Free Shipping
                      </h4>
                      <p className="small text-muted mb-0">
                        On orders over $150
                      </p>
                    </div>
                  </div>
                </div>
                <div className="col-12 col-sm-6">
                  <div className="d-flex align-items-start">
                    <RefreshCwIcon
                      className="text-muted mt-1 me-2"
                      style={{
                        width: '1.25rem',
                        height: '1.25rem'
                      }} />
                    
                    <div>
                      <h4 className="small fw-medium text-gray-900 mb-1">
                        Free Returns
                      </h4>
                      <p className="small text-muted mb-0">Within 30 days</p>
                    </div>
                  </div>
                </div>
                <div className="col-12">
                  <div className="d-flex align-items-start">
                    <ShieldCheckIcon
                      className="text-muted mt-1 me-2"
                      style={{
                        width: '1.25rem',
                        height: '1.25rem'
                      }} />
                    
                    <div>
                      <h4 className="small fw-medium text-gray-900 mb-1">
                        Secure Checkout
                      </h4>
                      <p className="small text-muted mb-0">
                        Your payment information is processed securely.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </form>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 &&
        <div className="mt-5 pt-5 border-top border-gray-200">
            <h2 className="fs-3 font-serif fw-bold text-gray-900 mb-4">
              You May Also Like
            </h2>
            <div className="row g-4">
              {relatedProducts.map((p) =>
            <div className="col-12 col-sm-6 col-lg-3" key={p.id}>
                  <Link to={`/product/${p.id}`} className="product-card">
                    <div className="product-img-wrapper mb-3">
                      <img
                    src={p.images[0]}
                    alt={p.name}
                    className="img-main" />
                  
                    </div>
                    <h3 className="small fw-medium text-gray-900 text-accent-hover mb-1">
                      {p.name}
                    </h3>
                    <p className="small text-muted mb-0">${p.price}</p>
                  </Link>
                </div>
            )}
            </div>
          </div>
        }
      </div>
    </div>);

}