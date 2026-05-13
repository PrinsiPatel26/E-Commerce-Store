import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
  CheckCircle2Icon,
  CreditCardIcon,
  LockIcon,
  ChevronLeftIcon } from
'lucide-react';
import { useCart } from '../context/CartContext';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { toast } from 'sonner';
type CheckoutStep = 'shipping' | 'payment' | 'success';
export function Checkout() {
  const { items, cartTotal, clearCart } = useCart();
  const navigate = useNavigate();
  const [step, setStep] = useState<CheckoutStep>('shipping');
  const [isProcessing, setIsProcessing] = useState(false);
  // Form State
  const [shippingInfo, setShippingInfo] = useState({
    firstName: '',
    lastName: '',
    email: '',
    address: '',
    city: '',
    state: '',
    zip: ''
  });
  const [paymentInfo, setPaymentInfo] = useState({
    cardNumber: '',
    expDate: '',
    cvc: '',
    nameOnCard: ''
  });
  const shipping = cartTotal > 150 ? 0 : 15;
  const tax = cartTotal * 0.08;
  const total = cartTotal + shipping + tax;
  // Redirect if empty cart and not on success page
  if (items.length === 0 && step !== 'success') {
    return (
      <div className="min-vh-100 d-flex align-items-center justify-content-center bg-main">
        <div className="text-center">
          <p className="mb-3">Your cart is empty.</p>
          <Button onClick={() => navigate('/shop')}>Return to Shop</Button>
        </div>
      </div>);

  }
  const handleShippingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Basic validation could go here
    setStep('payment');
    window.scrollTo(0, 0);
  };
  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);
    // Simulate payment processing
    setTimeout(() => {
      setIsProcessing(false);
      setStep('success');
      clearCart();
      toast.success('Order placed successfully!');
      window.scrollTo(0, 0);
    }, 1500);
  };
  if (step === 'success') {
    return (
      <div
        className="min-vh-100 bg-main d-flex align-items-center justify-content-center"
        style={{
          paddingTop: '6rem',
          paddingBottom: '5rem'
        }}>
        
        <motion.div
          initial={{
            opacity: 0,
            scale: 0.95
          }}
          animate={{
            opacity: 1,
            scale: 1
          }}
          className="bg-white rounded-4 shadow-sm border border-gray-100 p-4 p-sm-5 text-center mx-3"
          style={{
            maxWidth: '42rem',
            width: '100%'
          }}>
          
          <div
            className="d-inline-flex align-items-center justify-content-center rounded-circle bg-green-50 mb-4"
            style={{
              width: '5rem',
              height: '5rem'
            }}>
            
            <CheckCircle2Icon
              className="text-success"
              style={{
                width: '2.5rem',
                height: '2.5rem'
              }} />
            
          </div>
          <h1 className="fs-2 font-serif fw-bold text-gray-900 mb-3">
            Order Confirmed!
          </h1>
          <p className="text-muted mb-4 fs-5">
            Thank you for your purchase, {shippingInfo.firstName || 'Customer'}.
            We've received your order and will email you a confirmation shortly.
          </p>
          <div className="bg-gray-50 rounded-3 p-4 mb-4 text-start">
            <h3 className="fs-6 fw-medium text-gray-900 mb-2">Order Details</h3>
            <p className="small text-gray-600 mb-1">
              Order Number: #AURA-{Math.floor(Math.random() * 1000000)}
            </p>
            <p className="small text-gray-600 mb-0">
              Total Paid: ${total.toFixed(2)}
            </p>
          </div>
          <Button size="lg" onClick={() => navigate('/')}>
            Return to Home
          </Button>
        </motion.div>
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
        {/* Checkout Header */}
        <div className="mb-4 d-flex align-items-center justify-content-between">
          <Link
            to="/cart"
            className="d-flex align-items-center small fw-medium text-muted text-decoration-none text-gray-900-hover">
            
            <ChevronLeftIcon
              className="me-1"
              style={{
                width: '1rem',
                height: '1rem'
              }} />
            {' '}
            Back to Cart
          </Link>
          <div className="d-flex align-items-center gap-2 small fw-medium">
            <span className={step === 'shipping' ? 'text-ink' : 'text-muted'}>
              Shipping
            </span>
            <span className="text-gray-300">/</span>
            <span className={step === 'payment' ? 'text-ink' : 'text-muted'}>
              Payment
            </span>
          </div>
        </div>

        <div className="row gx-lg-5">
          {/* Main Form Area */}
          <div className="col-12 col-lg-7 col-xl-8 mb-5 mb-lg-0">
            <AnimatePresence mode="wait">
              {step === 'shipping' &&
              <motion.div
                key="shipping"
                initial={{
                  opacity: 0,
                  x: -20
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                exit={{
                  opacity: 0,
                  x: -20
                }}
                className="bg-white shadow-sm rounded-3 border border-gray-100 p-4 p-sm-5">
                
                  <h2 className="fs-3 font-serif fw-bold text-gray-900 mb-4">
                    Shipping Information
                  </h2>
                  <form
                  onSubmit={handleShippingSubmit}
                  className="d-flex flex-column gap-4">
                  
                    <div className="row g-3">
                      <div className="col-12 col-sm-6">
                        <Input
                        label="First Name"
                        required
                        value={shippingInfo.firstName}
                        onChange={(e) =>
                        setShippingInfo({
                          ...shippingInfo,
                          firstName: e.target.value
                        })
                        } />
                      
                      </div>
                      <div className="col-12 col-sm-6">
                        <Input
                        label="Last Name"
                        required
                        value={shippingInfo.lastName}
                        onChange={(e) =>
                        setShippingInfo({
                          ...shippingInfo,
                          lastName: e.target.value
                        })
                        } />
                      
                      </div>
                    </div>
                    <Input
                    label="Email Address"
                    type="email"
                    required
                    value={shippingInfo.email}
                    onChange={(e) =>
                    setShippingInfo({
                      ...shippingInfo,
                      email: e.target.value
                    })
                    } />
                  
                    <Input
                    label="Street Address"
                    required
                    value={shippingInfo.address}
                    onChange={(e) =>
                    setShippingInfo({
                      ...shippingInfo,
                      address: e.target.value
                    })
                    } />
                  
                    <div className="row g-3">
                      <div className="col-12 col-sm-4">
                        <Input
                        label="City"
                        required
                        value={shippingInfo.city}
                        onChange={(e) =>
                        setShippingInfo({
                          ...shippingInfo,
                          city: e.target.value
                        })
                        } />
                      
                      </div>
                      <div className="col-12 col-sm-4">
                        <Input
                        label="State / Province"
                        required
                        value={shippingInfo.state}
                        onChange={(e) =>
                        setShippingInfo({
                          ...shippingInfo,
                          state: e.target.value
                        })
                        } />
                      
                      </div>
                      <div className="col-12 col-sm-4">
                        <Input
                        label="ZIP / Postal Code"
                        required
                        value={shippingInfo.zip}
                        onChange={(e) =>
                        setShippingInfo({
                          ...shippingInfo,
                          zip: e.target.value
                        })
                        } />
                      
                      </div>
                    </div>
                    <div className="pt-3">
                      <Button type="submit" size="lg" fullWidth>
                        Continue to Payment
                      </Button>
                    </div>
                  </form>
                </motion.div>
              }

              {step === 'payment' &&
              <motion.div
                key="payment"
                initial={{
                  opacity: 0,
                  x: 20
                }}
                animate={{
                  opacity: 1,
                  x: 0
                }}
                exit={{
                  opacity: 0,
                  x: 20
                }}
                className="bg-white shadow-sm rounded-3 border border-gray-100 p-4 p-sm-5">
                
                  <div className="d-flex align-items-center justify-content-between mb-4">
                    <h2 className="fs-3 font-serif fw-bold text-gray-900 mb-0">
                      Payment Details
                    </h2>
                    <div className="d-flex align-items-center text-success small fw-medium">
                      <LockIcon
                      className="me-1"
                      style={{
                        width: '1rem',
                        height: '1rem'
                      }} />
                    {' '}
                      Secure
                    </div>
                  </div>

                  <div className="bg-gray-50 rounded-3 p-3 mb-4 d-flex align-items-start border border-gray-200">
                    <CreditCardIcon
                    className="text-muted me-3 mt-1"
                    style={{
                      width: '1.5rem',
                      height: '1.5rem'
                    }} />
                  
                    <div>
                      <p className="small fw-medium text-gray-900 mb-1">
                        Credit Card
                      </p>
                      <p
                      className="small text-muted mb-0"
                      style={{
                        fontSize: '0.75rem'
                      }}>
                      
                        Safe money transfer using your bank account. We support
                        Mastercard, Visa, Discover and Stripe.
                      </p>
                    </div>
                  </div>

                  <form
                  onSubmit={handlePaymentSubmit}
                  className="d-flex flex-column gap-4">
                  
                    <Input
                    label="Name on Card"
                    required
                    value={paymentInfo.nameOnCard}
                    onChange={(e) =>
                    setPaymentInfo({
                      ...paymentInfo,
                      nameOnCard: e.target.value
                    })
                    } />
                  
                    <Input
                    label="Card Number"
                    placeholder="0000 0000 0000 0000"
                    maxLength={19}
                    required
                    value={paymentInfo.cardNumber}
                    onChange={(e) => {
                      const val = e.target.value.replace(/\D/g, '');
                      const formatted = val.replace(/(\d{4})/g, '$1 ').trim();
                      setPaymentInfo({
                        ...paymentInfo,
                        cardNumber: formatted
                      });
                    }} />
                  
                    <div className="row g-3">
                      <div className="col-6">
                        <Input
                        label="Expiration Date"
                        placeholder="MM/YY"
                        maxLength={5}
                        required
                        value={paymentInfo.expDate}
                        onChange={(e) => {
                          let val = e.target.value.replace(/\D/g, '');
                          if (val.length > 2)
                          val = val.slice(0, 2) + '/' + val.slice(2, 4);
                          setPaymentInfo({
                            ...paymentInfo,
                            expDate: val
                          });
                        }} />
                      
                      </div>
                      <div className="col-6">
                        <Input
                        label="CVC"
                        placeholder="123"
                        maxLength={4}
                        required
                        value={paymentInfo.cvc}
                        onChange={(e) =>
                        setPaymentInfo({
                          ...paymentInfo,
                          cvc: e.target.value.replace(/\D/g, '')
                        })
                        } />
                      
                      </div>
                    </div>

                    <div className="pt-4 d-flex gap-3">
                      <Button
                      type="button"
                      variant="outline"
                      onClick={() => setStep('shipping')}
                      className="w-25">
                      
                        Back
                      </Button>
                      <Button
                      type="submit"
                      size="lg"
                      className="flex-grow-1"
                      isLoading={isProcessing}>
                      
                        Pay ${total.toFixed(2)}
                      </Button>
                    </div>
                  </form>
                </motion.div>
              }
            </AnimatePresence>
          </div>

          {/* Order Summary Sidebar */}
          <div className="col-12 col-lg-5 col-xl-4">
            <div className="bg-white shadow-sm rounded-3 border border-gray-100 p-4 sticky-top-offset">
              <h3 className="fs-5 fw-medium text-gray-900 mb-3">
                In your cart
              </h3>

              <ul
                className="list-unstyled mb-4 overflow-auto pe-2"
                style={{
                  maxHeight: '16rem'
                }}>
                
                {items.map((item) =>
                <li
                  key={`${item.id}-${item.selectedSize}-${item.selectedColor}`}
                  className="py-2 d-flex">
                  
                    <div
                    className="rounded bg-gray-100 overflow-hidden border border-gray-200 flex-shrink-0"
                    style={{
                      width: '3rem',
                      height: '4rem'
                    }}>
                    
                      <img
                      src={item.images[0]}
                      alt={item.name}
                      className="w-100 h-100 object-fit-cover" />
                    
                    </div>
                    <div className="ms-3 flex-grow-1 d-flex flex-column justify-content-center">
                      <p className="small fw-medium text-gray-900 mb-0 line-clamp-1">
                        {item.name}
                      </p>
                      <p
                      className="small text-muted mb-0"
                      style={{
                        fontSize: '0.75rem'
                      }}>
                      
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <div className="ms-2 d-flex align-items-center">
                      <p className="small fw-medium text-gray-900 mb-0">
                        ${(item.price * item.quantity).toFixed(2)}
                      </p>
                    </div>
                  </li>
                )}
              </ul>

              <dl className="d-flex flex-column gap-2 small text-gray-600 border-top border-gray-100 pt-4 mb-0">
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
            </div>
          </div>
        </div>
      </div>
    </div>);

}