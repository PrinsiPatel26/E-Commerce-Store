import React from 'react';
import { Link } from 'react-router-dom';
import { Product } from '../types';
import { StarIcon } from 'lucide-react';
interface ProductCardProps {
  product: Product;
}
export function ProductCard({ product }: ProductCardProps) {
  return (
    <Link
      to={`/product/${product.id}`}
      className="product-card d-flex flex-column h-100">
      
      <div className="product-img-wrapper">
        {product.isNew && <div className="product-badge">New</div>}
        <img src={product.images[0]} alt={product.name} className="img-main" />
        {product.images[1] &&
        <img
          src={product.images[1]}
          alt={`${product.name} alternate view`}
          className="img-hover" />

        }
      </div>

      <div className="d-flex flex-column flex-grow-1">
        <div className="d-flex justify-content-between align-items-start mb-1">
          <h3 className="fs-6 fw-medium text-gray-900 text-accent-hover line-clamp-1 mb-0">
            {product.name}
          </h3>
          <span className="fs-6 fw-medium text-gray-900 ms-3">
            ${product.price}
          </span>
        </div>

        <p className="small text-muted mb-2">{product.category}</p>

        <div className="d-flex align-items-center mt-auto">
          <div className="d-flex align-items-center">
            <StarIcon
              className="text-yellow-500"
              style={{
                width: '1rem',
                height: '1rem',
                fill: 'currentColor'
              }} />
            
            <span className="ms-1 small fw-medium text-gray-700">
              {product.rating}
            </span>
          </div>
          <span className="mx-2 text-gray-300">•</span>
          <span className="small text-muted">{product.reviews} reviews</span>
        </div>
      </div>
    </Link>);

}