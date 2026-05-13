import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  XIcon,
  MinusIcon,
  PlusIcon,
  Trash2Icon,
  ShoppingBagIcon } from
'lucide-react';
import { useCart } from '../../context/CartContext';
import { Button } from '../ui/Button';
export function CartDrawer() {
  const {
    isDrawerOpen,
    toggleDrawer,
    items,
    cartTotal,
    updateQuantity,
    removeItem
  } = useCart();
  const navigate = useNavigate();
  const handleCheckout = () => {
    toggleDrawer(false);
    navigate('/checkout');
  };
  const handleViewCart = () => {
    toggleDrawer(false);
    navigate('/cart');
  };
  return (
    <AnimatePresence>
      {isDrawerOpen &&
      <>
          {/* Backdrop */}
          <motion.div
          initial={{
            opacity: 0
          }}
          animate={{
            opacity: 1
          }}
          exit={{
            opacity: 0
          }}
          onClick={() => toggleDrawer(false)}
          className="cart-drawer-overlay" />
        

          {/* Drawer */}
          <motion.div
          initial={{
            x: '100%'
          }}
          animate={{
            x: 0
          }}
          exit={{
            x: '100%'
          }}
          transition={{
            type: 'spring',
            damping: 25,
            stiffness: 200
          }}
          className="cart-drawer">
          
            {/* Header */}
            <div className="d-flex align-items-center justify-content-between p-4 border-bottom border-gray-100">
              <h2 className="fs-5 font-serif fw-semibold text-gray-900 mb-0">
                Your Cart ({items.length})
              </h2>
              <button onClick={() => toggleDrawer(false)} className="icon-btn">
                <XIcon
                style={{
                  width: '1.25rem',
                  height: '1.25rem'
                }} />
              
              </button>
            </div>

            {/* Cart Items */}
            <div className="flex-grow-1 overflow-auto p-4">
              {items.length === 0 ?
            <div className="h-100 d-flex flex-column align-items-center justify-content-center text-center gap-3">
                  <div
                className="rounded-circle bg-gray-50 d-flex align-items-center justify-content-center"
                style={{
                  width: '4rem',
                  height: '4rem'
                }}>
                
                    <ShoppingBagIcon
                  className="text-gray-300"
                  style={{
                    width: '2rem',
                    height: '2rem'
                  }} />
                
                  </div>
                  <div>
                    <p className="text-gray-900 fw-medium mb-1">
                      Your cart is empty
                    </p>
                    <p className="text-muted small mb-0">
                      Looks like you haven't added anything yet.
                    </p>
                  </div>
                  <Button
                onClick={() => {
                  toggleDrawer(false);
                  navigate('/shop');
                }}
                className="mt-3">
                
                    Start Shopping
                  </Button>
                </div> :

            <ul className="list-unstyled d-flex flex-column gap-4 mb-0">
                  {items.map((item) =>
              <li
                key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                className="d-flex py-2">
                
                      <div className="cart-item-img">
                        <img src={item.images[0]} alt={item.name} />
                      </div>

                      <div className="ms-3 d-flex flex-column flex-grow-1">
                        <div>
                          <div className="d-flex justify-content-between fw-medium text-gray-900">
                            <h3 className="fs-6 line-clamp-1 me-3 mb-0">
                              <Link
                          to={`/product/${item.id}`}
                          onClick={() => toggleDrawer(false)}
                          className="text-decoration-none text-gray-900 text-accent-hover">
                          
                                {item.name}
                              </Link>
                            </h3>
                            <p className="mb-0">
                              ${(item.price * item.quantity).toFixed(2)}
                            </p>
                          </div>
                          <div className="mt-1 d-flex small text-muted gap-2">
                            {item.selectedColor &&
                      <span>{item.selectedColor}</span>
                      }
                            {item.selectedColor && item.selectedSize &&
                      <span>|</span>
                      }
                            {item.selectedSize &&
                      <span>Size {item.selectedSize}</span>
                      }
                          </div>
                        </div>
                        <div className="d-flex align-items-end justify-content-between mt-auto">
                          <div
                      className="d-flex align-items-center border border-gray-200 rounded"
                      style={{
                        height: '32px'
                      }}>
                      
                            <button
                        onClick={() =>
                        updateQuantity(
                          item.id,
                          item.quantity - 1,
                          item.selectedSize,
                          item.selectedColor
                        )
                        }
                        className="btn btn-link text-decoration-none text-gray-500 p-0 px-2 h-100 d-flex align-items-center">
                        
                              <MinusIcon
                          style={{
                            width: '0.875rem',
                            height: '0.875rem'
                          }} />
                        
                            </button>
                            <span
                        className="fw-medium text-gray-900 text-center"
                        style={{
                          width: '2rem',
                          fontSize: '0.875rem'
                        }}>
                        
                              {item.quantity}
                            </span>
                            <button
                        onClick={() =>
                        updateQuantity(
                          item.id,
                          item.quantity + 1,
                          item.selectedSize,
                          item.selectedColor
                        )
                        }
                        className="btn btn-link text-decoration-none text-gray-500 p-0 px-2 h-100 d-flex align-items-center">
                        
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
                      className="btn btn-link text-decoration-none text-gray-400 p-0 text-danger-hover transition-colors">
                      
                            <Trash2Icon
                        style={{
                          width: '1rem',
                          height: '1rem'
                        }} />
                      
                          </button>
                        </div>
                      </div>
                    </li>
              )}
                </ul>
            }
            </div>

            {/* Footer */}
            {items.length > 0 &&
          <div className="border-top border-gray-100 p-4 bg-gray-50">
                <div className="d-flex justify-content-between fw-medium text-gray-900 mb-3">
                  <p className="mb-0">Subtotal</p>
                  <p className="mb-0">${cartTotal.toFixed(2)}</p>
                </div>
                <p className="small text-muted mb-4">
                  Shipping and taxes calculated at checkout.
                </p>
                <div className="d-flex flex-column gap-2">
                  <Button onClick={handleCheckout} fullWidth>
                    Checkout
                  </Button>
                  <Button onClick={handleViewCart} variant="outline" fullWidth>
                    View Cart
                  </Button>
                </div>
              </div>
          }
          </motion.div>
        </>
      }
    </AnimatePresence>);

}