'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useCart } from '@/lib/store';
import { formatPrice, calculateDiscount } from '@/lib/utils';
import { FiHeart, FiShoppingBag } from 'react-icons/fi';

export default function ProductCard({ product }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isFavorite, setIsFavorite] = useState(false);
  const addToCart = useCart((state) => state.addToCart);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: 'M', // Default size, can be changed in product detail page
      quantity: 1,
    });
  };

  const discountPercentage = product.originalPrice ? calculateDiscount(product.originalPrice, product.price) : 0;

  return (
    <Link href={`/product/${product.id}`}>
      <div className="group cursor-pointer">
        {/* Image Container */}
        <div
          className="relative overflow-hidden bg-beige aspect-square mb-4"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover group-hover:scale-110 transition duration-500"
            priority
          />

          {/* Discount Badge */}
          {discountPercentage > 0 && (
            <div className="absolute top-4 right-4 bg-terracotta text-cream px-3 py-1 text-xs font-bold">
              -{discountPercentage}%
            </div>
          )}

          {/* Hover Actions */}
          {isHovered && (
            <div className="absolute inset-0 bg-charcoal/40 flex items-center justify-center gap-4 animate-fadeIn">
              <button
                onClick={handleAddToCart}
                className="bg-cream text-charcoal px-6 py-3 font-medium flex items-center gap-2 hover:bg-gold transition"
              >
                <FiShoppingBag size={18} />
                Add
              </button>
              <button
                onClick={(e) => {
                  e.preventDefault();
                  setIsFavorite(!isFavorite);
                }}
                className={`p-3 rounded-full transition ${
                  isFavorite ? 'bg-terracotta text-cream' : 'bg-cream text-charcoal hover:bg-gold'
                }`}
              >
                <FiHeart size={18} fill={isFavorite ? 'currentColor' : 'none'} />
              </button>
            </div>
          )}
        </div>

        {/* Product Info */}
        <div>
          <h3 className="text-sm font-medium text-charcoal mb-2 line-clamp-2">{product.name}</h3>
          
          <p className="text-xs text-dusty mb-3 capitalize">{product.category}</p>

          {/* Price */}
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-charcoal">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-sm text-dusty line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>

          {/* Colors */}
          {product.colors && product.colors.length > 0 && (
            <div className="flex gap-2 mt-3">
              {product.colors.slice(0, 3).map((color, idx) => (
                <div
                  key={idx}
                  className="w-4 h-4 rounded-full border border-dusty hover:border-charcoal transition"
                  style={{ backgroundColor: getColorValue(color) }}
                  title={color}
                />
              ))}
              {product.colors.length > 3 && (
                <span className="text-xs text-dusty">+{product.colors.length - 3}</span>
              )}
            </div>
          )}
        </div>
      </div>
    </Link>
  );
}

// Helper function to get color values
function getColorValue(colorName) {
  const colorMap = {
    cream: '#FAF8F3',
    ivory: '#FFFFF0',
    terracotta: '#B85C3C',
    gold: '#D4A574',
    charcoal: '#2C2C2C',
  };
  return colorMap[colorName.toLowerCase()] || '#D4A574';
}
