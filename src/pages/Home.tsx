import React, { Children } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowRightIcon,
  TruckIcon,
  ShieldCheckIcon,
  RefreshCwIcon } from
'lucide-react';
import { Button } from '../components/ui/Button';
import { ProductCard } from '../components/ProductCard';
import { products, categories } from '../data/products';
export function Home() {
  const featuredProducts = products.filter((p) => p.isFeatured).slice(0, 4);
  const newArrivals = products.filter((p) => p.isNew).slice(0, 4);
  const fadeIn = {
    hidden: {
      opacity: 0,
      y: 20
    },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6
      }
    }
  };
  const staggerContainer = {
    hidden: {
      opacity: 0
    },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };
  return (
    <div className="d-flex flex-column min-vh-100">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-bg">
          <img
            src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?auto=format&fit=crop&q=80&w=2000"
            alt="Hero background" />
          
          <div className="hero-overlay" />
        </div>

        <div className="hero-content">
          <motion.h1
            initial={{
              opacity: 0,
              y: 30
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8,
              delay: 0.2
            }}
            className="display-4 display-md-3 font-serif fw-bold text-white mb-4 lh-sm">
            
            Elevate Your Everyday Essentials
          </motion.h1>
          <motion.p
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8,
              delay: 0.4
            }}
            className="fs-5 text-white-50 mb-5 fw-light">
            
            Discover our curated collection of premium apparel, accessories, and
            home goods designed for modern living.
          </motion.p>
          <motion.div
            initial={{
              opacity: 0,
              y: 20
            }}
            animate={{
              opacity: 1,
              y: 0
            }}
            transition={{
              duration: 0.8,
              delay: 0.6
            }}>
            
            <Link to="/shop">
              <Button size="lg" className="bg-white text-ink border-white">
                Shop the Collection
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Value Props */}
      <section className="py-5 bg-white border-bottom border-gray-100">
        <div className="container-aura">
          <div className="row text-center gy-4">
            <div className="col-12 col-md-4">
              <div className="d-flex flex-column align-items-center p-3">
                <div
                  className="rounded-circle bg-gray-50 d-flex align-items-center justify-content-center mb-3 text-accent"
                  style={{
                    width: '3rem',
                    height: '3rem'
                  }}>
                  
                  <TruckIcon
                    style={{
                      width: '1.5rem',
                      height: '1.5rem'
                    }} />
                  
                </div>
                <h3 className="fs-5 fw-medium text-gray-900 mb-2">
                  Free Shipping
                </h3>
                <p className="text-muted small mb-0">On all orders over $150</p>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="d-flex flex-column align-items-center p-3">
                <div
                  className="rounded-circle bg-gray-50 d-flex align-items-center justify-content-center mb-3 text-accent"
                  style={{
                    width: '3rem',
                    height: '3rem'
                  }}>
                  
                  <ShieldCheckIcon
                    style={{
                      width: '1.5rem',
                      height: '1.5rem'
                    }} />
                  
                </div>
                <h3 className="fs-5 fw-medium text-gray-900 mb-2">
                  Secure Payments
                </h3>
                <p className="text-muted small mb-0">
                  100% secure checkout process
                </p>
              </div>
            </div>
            <div className="col-12 col-md-4">
              <div className="d-flex flex-column align-items-center p-3">
                <div
                  className="rounded-circle bg-gray-50 d-flex align-items-center justify-content-center mb-3 text-accent"
                  style={{
                    width: '3rem',
                    height: '3rem'
                  }}>
                  
                  <RefreshCwIcon
                    style={{
                      width: '1.5rem',
                      height: '1.5rem'
                    }} />
                  
                </div>
                <h3 className="fs-5 fw-medium text-gray-900 mb-2">
                  Easy Returns
                </h3>
                <p className="text-muted small mb-0">30-day return policy</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-5 py-lg-5 bg-main">
        <div className="container-aura mt-4 mb-4">
          <div className="d-flex justify-content-between align-items-end mb-4 pb-2">
            <h2 className="fs-2 font-serif fw-bold text-gray-900 mb-0">
              Shop by Category
            </h2>
            <Link
              to="/shop"
              className="d-none d-sm-flex align-items-center small fw-medium text-accent text-decoration-none text-accent-hover">
              
              View all{' '}
              <ArrowRightIcon
                className="ms-1"
                style={{
                  width: '1rem',
                  height: '1rem'
                }} />
              
            </Link>
          </div>

          <div className="row g-4">
            {[
            {
              name: 'Apparel',
              image:
              'https://images.unsplash.com/photo-1434389678232-0408d234ce08?auto=format&fit=crop&q=80&w=800'
            },
            {
              name: 'Accessories',
              image:
              'https://images.unsplash.com/photo-1509319117193-57bab727e09d?auto=format&fit=crop&q=80&w=800'
            },
            {
              name: 'Home',
              image:
              'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?auto=format&fit=crop&q=80&w=800'
            },
            {
              name: 'Electronics',
              image:
              'https://images.unsplash.com/photo-1498049794561-7780e7231661?auto=format&fit=crop&q=80&w=800'
            }].
            map((cat, idx) =>
            <div key={cat.name} className="col-12 col-sm-6 col-lg-3">
                <Link
                to={`/shop?category=${cat.name}`}
                className="category-card">
                
                  <img src={cat.image} alt={cat.name} />
                  <div className="category-overlay" />
                  <div className="category-label">
                    <span>{cat.name}</span>
                  </div>
                </Link>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-5 py-lg-5 bg-white">
        <div className="container-aura mt-4 mb-4">
          <div className="text-center mb-5">
            <h2 className="fs-2 font-serif fw-bold text-gray-900 mb-3">
              Trending Now
            </h2>
            <p
              className="text-muted mx-auto"
              style={{
                maxWidth: '42rem'
              }}>
              
              Our most sought-after pieces, handpicked for you.
            </p>
          </div>

          <motion.div
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{
              once: true,
              margin: '-100px'
            }}
            className="row g-4 g-lg-5">
            
            {featuredProducts.map((product) =>
            <motion.div
              key={product.id}
              variants={fadeIn}
              className="col-12 col-sm-6 col-lg-3">
              
                <ProductCard product={product} />
              </motion.div>
            )}
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-5 py-lg-5 bg-ink text-white">
        <div className="container-aura mt-4 mb-4">
          <div className="row align-items-center gy-5">
            <div className="col-12 col-lg-6 order-2 order-lg-1">
              <img
                src="https://images.unsplash.com/photo-1556905055-8f358a7a47b2?auto=format&fit=crop&q=80&w=1200"
                alt="Our story"
                className="rounded-4 object-fit-cover w-100"
                style={{
                  height: '500px'
                }} />
              
            </div>
            <div className="col-12 col-lg-6 order-1 order-lg-2 ps-lg-5">
              <h2 className="fs-1 font-serif fw-bold mb-4">
                Designed for life. Built to last.
              </h2>
              <p className="text-white-50 fs-5 mb-4 fw-light lh-lg">
                We believe in fewer, better things. Every piece in our
                collection is thoughtfully designed and ethically crafted using
                premium materials that stand the test of time.
              </p>
              <p className="text-white-50 fs-5 mb-5 fw-light lh-lg">
                By partnering directly with the world's best factories, we
                bypass traditional markups to offer exceptional quality at an
                honest price.
              </p>
              <Button variant="outline" className="border-white text-white">
                Read Our Story
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>);

}