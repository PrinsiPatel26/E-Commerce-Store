import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  MinusIcon,
  PlusIcon,
  Trash2Icon,
  ArrowRightIcon,
  ShoppingBagIcon } from
'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/Button';
export function Cart() {
  const { items, cartTotal, updateQuantity, removeItem } = useCart();
  const navigate = useNavigate();
  const shipping = cartTotal > 150 ? 0 : 15;
  const tax = cartTotal * 0.08; // 8% tax
  const total = cartTotal + shipping + tax;
  if (items.length === 0) {
    return (
      <div
        className="min-vh-100 bg-main d-flex align-items-center justify-content-center"
        style={{
          paddingTop: '6rem',
          paddingBottom: '5rem'
        }}>
        
        <div className="container-aura text-center">
          <div
            className="d-inline-flex align-items-center justify-content-center rounded-circle bg-gray-100 mb-4"
            style={{
              width: '6rem',
              height: '6rem'
            }}>
            
            <ShoppingBagIcon
              className="text-gray-400"
              style={{
                width: '2.5rem',
                height: '2.5rem'
              }} />
            
          </div>
          <h1 className="fs-2 font-serif fw-bold text-gray-900 mb-3">
            Your cart is empty
          </h1>
          <p
            className="text-muted mb-4 mx-auto"
            style={{
              maxWidth: '28rem'
            }}>
            
            Looks like you haven't added anything to your cart yet. Browse our
            collection to find something you'll love.
          </p>
          <Button size="lg" onClick={() => navigate('/shop')}>
            Continue Shopping
          </Button>
        </div>
      </div>);

  }
  return (
    <div
      className="min-vh-100 bg-main"
      style={{
        paddingTop: '6rem',
        paddingBottom: '5rem'
      }}>
      
      <div className="container-aura">
        <h1 className="fs-2 font-serif fw-bold text-gray-900 mb-5">
          Shopping Cart
        </h1>

        <div className="row gx-lg-5">
          {/* Cart Items */}
          <div className="col-12 col-lg-8 mb-5 mb-lg-0">
            <div className="bg-white shadow-sm rounded-3 border border-gray-100 overflow-hidden">
              <ul className="list-unstyled mb-0">
                {items.map((item, index) =>
                <li
                  key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                  className={`p-4 d-flex flex-column flex-sm-row ${index !== items.length - 1 ? 'border-bottom border-gray-200' : ''}`}>
                  
                    <div
                    className="cart-item-img mb-3 mb-sm-0"
                    style={{
                      width: '100%',
                      maxWidth: '8rem',
                      height: '10rem'
                    }}>
                    
                      <img src={item.images[0]} alt={item.name} />
                    </div>

                    <div className="ms-sm-4 d-flex flex-column flex-grow-1">
                      <div className="d-flex justify-content-between">
                        <div>
                          <h3 className="fs-5 fw-medium text-gray-900 mb-1">
                            <Link
                            to={`/product/${item.id}`}
                            className="text-decoration-none text-gray-900 text-accent-hover transition-colors">
                            
                              {item.name}
                            </Link>
                          </h3>
                          <div className="d-flex small text-muted gap-2">
                            {item.selectedColor &&
                          <span>Color: {item.selectedColor}</span>
                          }
                            {item.selectedColor && item.selectedSize &&
                          <span>|</span>
                          }
                            {item.selectedSize &&
                          <span>Size: {item.selectedSize}</span>
                          }
                          </div>
                        </div>
                        <p className="fs-5 fw-medium text-gray-900 mb-0">
                          ${(item.price * item.quantity).toFixed(2)}
                        </p>
                      </div>

                      <div className="mt-auto pt-3 d-flex align-items-center justify-content-between">
                        <div
                        className="qty-stepper"
                        style={{
                          height: '40px',
                          width: '100px'
                        }}>
                        
                          <button
                          type="button"
                          onClick={() =>
                          updateQuantity(
                            item.id,
                            item.quantity - 1,
                            item.selectedSize,
                            item.selectedColor
                          )
                          }>
                          
                            <MinusIcon
                            style={{
                              width: '0.875rem',
                              height: '0.875rem'
                            }} />
                          
                          </button>
                          <span className="small">{item.quantity}</span>
                          <button
                          type="button"
                          onClick={() =>
                          updateQuantity(
                            item.id,
                            item.quantity + 1,
                            item.selectedSize,
                            item.selectedColor
                          )
                          }>
                          
                            <PlusIcon
                            style={{
                              width: '0.875rem',
                              height: '0.875rem'
                            }} />
                          
                          </button>
                        </div>

                        <button
                        type="button"
                        onClick={() =>
                        removeItem(
                          item.id,
                          item.selectedSize,
                          item.selectedColor
                        )
                        }
                        className="btn btn-link text-decoration-none text-muted small fw-medium d-flex align-items-center p-0 text-danger-hover transition-colors">
                        
                          <Trash2Icon
                          className="me-1"
                          style={{
                            width: '1rem',
                            height: '1rem'
                          }} />
                        
                          <span className="d-none d-sm-inline">Remove</span>
                        </button>
                      </div>
                    </div>
                  </li>
                )}
              </ul>
            </div>
          </div>

          {/* Order Summary */}
          <div className="col-12 col-lg-4">
            <div className="bg-white shadow-sm rounded-3 border border-gray-100 p-4 sticky-top-offset">
              <h2 className="fs-5 fw-medium text-gray-900 mb-4">
                Order Summary
              </h2>

              <dl className="d-flex flex-column gap-3 small text-gray-600 mb-0">
                <div className="d-flex justify-content-between">
                  <dt className="fw-normal">Subtotal</dt>
                  <dd className="fw-medium text-gray-900 mb-0">
                    ${cartTotal.toFixed(2)}
                  </dd>
                </div>
                <div className="d-flex justify-content-between">
                  <dt className="fw-normal">Shipping</dt>
                  <dd className="fw-medium text-gray-900 mb-0">
                    {shipping === 0 ?
                    <span className="text-success">Free</span> :

                    `$${shipping.toFixed(2)}`
                    }
                  </dd>
                </div>
                <div className="d-flex justify-content-between">
                  <dt className="fw-normal">Estimated Tax</dt>
                  <dd className="fw-medium text-gray-900 mb-0">
                    ${tax.toFixed(2)}
                  </dd>
                </div>

                <div className="border-top border-gray-200 pt-3 mt-1 d-flex justify-content-between align-items-center">
                  <dt className="fs-6 fw-medium text-gray-900">Total</dt>
                  <dd className="fs-4 fw-bold text-gray-900 mb-0">
                    ${total.toFixed(2)}
                  </dd>
                </div>
              </dl>

              <div className="mt-4 d-flex flex-column gap-3">
                <Button
                  size="lg"
                  fullWidth
                  onClick={() => navigate('/checkout')}>
                  
                  Proceed to Checkout
                  <ArrowRightIcon
                    className="ms-2"
                    style={{
                      width: '1rem',
                      height: '1rem'
                    }} />
                  
                </Button>
                <div className="text-center">
                  <Link
                    to="/shop"
                    className="small fw-medium text-accent text-decoration-none text-accent-hover">
                    
                    or Continue Shopping
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>);

}