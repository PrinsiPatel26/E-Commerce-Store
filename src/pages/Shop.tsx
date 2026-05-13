import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { FilterIcon, ChevronDownIcon, SearchIcon } from 'lucide-react';
import { ProductCard } from '../components/ProductCard';
import { products, categories } from '../data/products';
import { Input } from '../components/ui/Input';
export function Shop() {
  const [searchParams, setSearchParams] = useSearchParams();
  const categoryParam = searchParams.get('category') || 'All';
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const handleCategoryChange = (cat: string) => {
    if (cat === 'All') {
      searchParams.delete('category');
    } else {
      searchParams.set('category', cat);
    }
    setSearchParams(searchParams);
  };
  const filteredAndSortedProducts = useMemo(() => {
    let result = [...products];
    // Filter by category
    if (categoryParam !== 'All') {
      result = result.filter((p) => p.category === categoryParam);
    }
    // Filter by search
    if (searchQuery) {
      const query = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
        p.name.toLowerCase().includes(query) ||
        p.description.toLowerCase().includes(query)
      );
    }
    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'newest':
        result.sort((a, b) => (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0));
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'featured':
      default:
        result.sort((a, b) => (b.isFeatured ? 1 : 0) - (a.isFeatured ? 1 : 0));
        break;
    }
    return result;
  }, [categoryParam, searchQuery, sortBy]);
  return (
    <div
      className="min-vh-100 bg-main"
      style={{
        paddingTop: '6rem',
        paddingBottom: '5rem'
      }}>
      
      <div className="container-aura">
        {/* Header */}
        <div className="mb-5">
          <h1 className="display-5 font-serif fw-bold text-gray-900 mb-3">
            {categoryParam === 'All' ? 'All Products' : categoryParam}
          </h1>
          <p className="text-muted mb-0">
            Showing {filteredAndSortedProducts.length} results
          </p>
        </div>

        {/* Toolbar */}
        <div className="d-flex flex-column flex-md-row md-align-items-center justify-content-between gap-3 mb-5 pb-4 border-bottom border-gray-200">
          {/* Categories (Desktop) */}
          <div className="d-none d-md-flex align-items-center gap-2 overflow-auto pb-2 pb-md-0">
            {categories.map((cat) =>
            <button
              key={cat}
              onClick={() => handleCategoryChange(cat)}
              className={`btn rounded-pill small fw-medium text-nowrap ${categoryParam === cat ? 'btn-dark' : 'btn-outline-custom bg-white text-gray-600'}`}>
              
                {cat}
              </button>
            )}
          </div>

          {/* Mobile Filter Toggle */}
          <div className="d-flex d-md-none align-items-center justify-content-between">
            <button
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="btn btn-link text-decoration-none text-gray-700 fw-medium d-flex align-items-center p-0">
              
              <FilterIcon
                className="me-2"
                style={{
                  width: '1rem',
                  height: '1rem'
                }} />
              
              Filters & Categories
            </button>
          </div>

          {/* Search & Sort */}
          <div className="d-flex align-items-center gap-3">
            <div
              className="position-relative d-none d-sm-block"
              style={{
                width: '16rem'
              }}>
              
              <div className="position-absolute top-50 start-0 translate-middle-y ps-3 d-flex align-items-center pointer-events-none">
                <SearchIcon
                  className="text-muted"
                  style={{
                    width: '1rem',
                    height: '1rem'
                  }} />
                
              </div>
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="form-control ps-5" />
              
            </div>

            <div className="d-flex align-items-center">
              <span className="small text-muted me-2 d-none d-sm-inline">
                Sort by:
              </span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="form-select"
                style={{
                  width: 'auto',
                  minWidth: '140px'
                }}>
                
                <option value="featured">Featured</option>
                <option value="newest">Newest Arrivals</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Mobile Filters Panel */}
        {isFilterOpen &&
        <div className="d-md-none mb-5 p-3 bg-white rounded-3 border border-gray-200 d-flex flex-column gap-3">
            <div>
              <h3 className="small fw-medium text-gray-900 mb-2">Categories</h3>
              <div className="d-flex flex-wrap gap-2">
                {categories.map((cat) =>
              <button
                key={cat}
                onClick={() => handleCategoryChange(cat)}
                className={`btn btn-sm rounded-pill fw-medium ${categoryParam === cat ? 'btn-dark' : 'btn-light text-gray-700'}`}>
                
                    {cat}
                  </button>
              )}
              </div>
            </div>
            <div>
              <h3 className="small fw-medium text-gray-900 mb-2">Search</h3>
              <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)} />
            
            </div>
          </div>
        }

        {/* Product Grid */}
        {filteredAndSortedProducts.length > 0 ?
        <motion.div layout className="row g-4 g-lg-5">
            {filteredAndSortedProducts.map((product) =>
          <motion.div
            layout
            initial={{
              opacity: 0,
              scale: 0.9
            }}
            animate={{
              opacity: 1,
              scale: 1
            }}
            exit={{
              opacity: 0,
              scale: 0.9
            }}
            transition={{
              duration: 0.3
            }}
            key={product.id}
            className="col-12 col-sm-6 col-lg-4 col-xl-3">
            
                <ProductCard product={product} />
              </motion.div>
          )}
          </motion.div> :

        <div className="text-center py-5 mt-5">
            <h3 className="fs-5 fw-medium text-gray-900 mb-2">
              No products found
            </h3>
            <p className="text-muted">
              Try adjusting your filters or search query.
            </p>
            <button
            onClick={() => {
              setSearchQuery('');
              handleCategoryChange('All');
            }}
            className="btn btn-link text-accent text-decoration-none fw-medium mt-3">
            
              Clear all filters
            </button>
          </div>
        }
      </div>
    </div>);

}