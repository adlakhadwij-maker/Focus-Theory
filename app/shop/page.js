'use client';

import { useState, useEffect } from 'react';
import ProductCard from '@/components/ProductCard';
import { useFilter } from '@/lib/store';
import { PRODUCT_CATEGORIES, PRODUCT_COLORS, PRODUCT_SIZES } from '@/lib/utils';
import { PRODUCTS } from '@/lib/products';
import { FiFilter, FiX } from 'react-icons/fi';

export default function ShopPage() {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showFilters, setShowFilters] = useState(false);

  const {
    selectedCategory,
    selectedSize,
    selectedColor,
    priceRange,
    setCategory,
    setSize,
    setColor,
    setPriceRange,
    resetFilters,
  } = useFilter();

  // Replace with a Firebase query once products live in Firestore.
  useEffect(() => {
    setProducts(PRODUCTS);
    setIsLoading(false);
  }, []);

  // Filter products
  useEffect(() => {
    let filtered = products;

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.category === selectedCategory);
    }

    if (selectedSize !== 'all') {
      filtered = filtered.filter((p) => p.sizes?.includes(selectedSize));
    }

    if (selectedColor !== 'all') {
      filtered = filtered.filter((p) => p.colors?.includes(selectedColor));
    }

    filtered = filtered.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

    setFilteredProducts(filtered);
  }, [products, selectedCategory, selectedSize, selectedColor, priceRange]);

  return (
    <div className="min-h-screen bg-cream">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Header */}
        <div className="mb-12">
          <h1 className="text-5xl font-serif mb-2">Our Collection</h1>
          <p className="text-dusty">Explore our premium linen collection</p>
        </div>

        <div className="flex gap-8">
          {/* Filters - Desktop */}
          <aside className="hidden md:block w-64 flex-shrink-0">
            <div className="sticky top-24">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-lg font-serif font-bold">Filters</h3>
                {(selectedCategory !== 'all' ||
                  selectedSize !== 'all' ||
                  selectedColor !== 'all' ||
                  priceRange[0] !== 0 ||
                  priceRange[1] !== 10000) && (
                  <button onClick={resetFilters} className="text-sm text-terracotta hover:text-charcoal">
                    Clear All
                  </button>
                )}
              </div>

              {/* Category Filter */}
              <div className="mb-8">
                <h4 className="font-semibold text-sm mb-4 text-charcoal">Category</h4>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="category"
                      value="all"
                      checked={selectedCategory === 'all'}
                      onChange={(e) => setCategory(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm text-dusty">All Products</span>
                  </label>
                  {PRODUCT_CATEGORIES.map((cat) => (
                    <label key={cat.value} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="category"
                        value={cat.value}
                        checked={selectedCategory === cat.value}
                        onChange={(e) => setCategory(e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm text-dusty">{cat.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Size Filter */}
              <div className="mb-8">
                <h4 className="font-semibold text-sm mb-4 text-charcoal">Size</h4>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="size"
                      value="all"
                      checked={selectedSize === 'all'}
                      onChange={(e) => setSize(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm text-dusty">All Sizes</span>
                  </label>
                  {PRODUCT_SIZES.map((size) => (
                    <label key={size} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="size"
                        value={size}
                        checked={selectedSize === size}
                        onChange={(e) => setSize(e.target.value)}
                        className="w-4 h-4"
                      />
                      <span className="text-sm text-dusty">{size}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Color Filter */}
              <div className="mb-8">
                <h4 className="font-semibold text-sm mb-4 text-charcoal">Color</h4>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="radio"
                      name="color"
                      value="all"
                      checked={selectedColor === 'all'}
                      onChange={(e) => setColor(e.target.value)}
                      className="w-4 h-4"
                    />
                    <span className="text-sm text-dusty">All Colors</span>
                  </label>
                  {PRODUCT_COLORS.map((color) => (
                    <label key={color.value} className="flex items-center gap-3 cursor-pointer">
                      <input
                        type="radio"
                        name="color"
                        value={color.value}
                        checked={selectedColor === color.value}
                        onChange={(e) => setColor(e.target.value)}
                        className="w-4 h-4"
                      />
                      <div className="flex items-center gap-2">
                        <span className="text-sm text-dusty">{color.name}</span>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Filter */}
              <div className="mb-8">
                <h4 className="font-semibold text-sm mb-4 text-charcoal">Price Range</h4>
                <div className="space-y-4">
                  <div>
                    <label className="text-xs text-dusty mb-2 block">Min: ₹{priceRange[0]}</label>
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      value={priceRange[0]}
                      onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                      className="w-full"
                    />
                  </div>
                  <div>
                    <label className="text-xs text-dusty mb-2 block">Max: ₹{priceRange[1]}</label>
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full"
                    />
                  </div>
                </div>
              </div>
            </div>
          </aside>

          {/* Mobile Filter Button */}
          <button
            onClick={() => setShowFilters(!showFilters)}
            className="md:hidden flex items-center gap-2 bg-charcoal text-cream px-4 py-2 mb-6 fixed bottom-4 left-6 z-40"
          >
            {showFilters ? <FiX /> : <FiFilter />}
            {showFilters ? 'Close' : 'Filters'}
          </button>

          {/* Mobile Filters */}
          {showFilters && (
            <aside className="fixed inset-0 bg-cream z-30 p-6 md:hidden overflow-y-auto">
              {/* Filter content (same as desktop) */}
              <button onClick={() => setShowFilters(false)} className="mb-6">
                <FiX size={24} />
              </button>
              {/* Add filter content here */}
            </aside>
          )}

          {/* Products Grid */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-8 border-b border-beige pb-4">
              <p className="text-sm text-dusty">
                Showing {filteredProducts.length} of {products.length} products
              </p>
            </div>

            {!isLoading && filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : !isLoading ? (
              <div className="text-center py-24">
                <p className="text-lg text-dusty mb-4">No products found</p>
                <button
                  onClick={resetFilters}
                  className="text-terracotta font-semibold hover:text-charcoal transition"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div key={i} className="bg-beige h-96 animate-pulse rounded-lg" />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
