'use client';

import { useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { getProductById } from '@/lib/products';
import { useCart } from '@/lib/store';
import { formatPrice, calculateDiscount, capitalize } from '@/lib/utils';
import { FiArrowLeft, FiShoppingBag } from 'react-icons/fi';

export default function ProductDetailPage() {
  const { id } = useParams();
  const router = useRouter();
  const product = getProductById(id);
  const addToCart = useCart((state) => state.addToCart);

  const [selectedSize, setSelectedSize] = useState(product?.sizes?.[0] ?? 'M');
  const [added, setAdded] = useState(false);

  if (!product) {
    return (
      <div className="min-h-screen bg-cream py-24 px-6 text-center">
        <p className="text-2xl font-serif mb-6">Product not found</p>
        <Link href="/shop" className="text-terracotta font-semibold hover:text-charcoal transition">
          Back to Shop
        </Link>
      </div>
    );
  }

  const discountPercentage = product.originalPrice
    ? calculateDiscount(product.originalPrice, product.price)
    : 0;

  const handleAddToCart = () => {
    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.images[0],
      size: selectedSize,
      quantity: 1,
    });
    setAdded(true);
  };

  return (
    <div className="min-h-screen bg-cream py-12 px-6">
      <div className="max-w-6xl mx-auto">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-terracotta hover:text-charcoal transition font-semibold mb-10"
        >
          <FiArrowLeft />
          Back
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
          <motion.div
            className="relative bg-beige aspect-square overflow-hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
          >
            <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
            {discountPercentage > 0 && (
              <div className="absolute top-4 right-4 bg-terracotta text-cream px-3 py-1 text-xs font-bold">
                -{discountPercentage}%
              </div>
            )}
          </motion.div>

          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <p className="text-sm text-dusty capitalize mb-2">{product.category}</p>
            <h1 className="text-4xl font-serif mb-4">{product.name}</h1>

            <div className="flex items-center gap-3 mb-6">
              <span className="text-2xl font-bold text-charcoal">{formatPrice(product.price)}</span>
              {product.originalPrice && (
                <span className="text-lg text-dusty line-through">{formatPrice(product.originalPrice)}</span>
              )}
            </div>

            {product.description && (
              <p className="text-dusty leading-relaxed mb-8">{product.description}</p>
            )}

            {product.sizes && (
              <div className="mb-8">
                <h4 className="font-semibold text-sm mb-3 text-charcoal">Size</h4>
                <div className="flex flex-wrap gap-3">
                  {product.sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() => setSelectedSize(size)}
                      className={`w-12 h-12 border font-semibold transition ${
                        selectedSize === size
                          ? 'bg-charcoal text-cream border-charcoal'
                          : 'border-beige text-charcoal hover:border-charcoal'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {product.colors && (
              <div className="mb-10">
                <h4 className="font-semibold text-sm mb-3 text-charcoal">Available Colors</h4>
                <p className="text-sm text-dusty">
                  {product.colors.map((c) => capitalize(c)).join(', ')}
                </p>
              </div>
            )}

            <button
              onClick={handleAddToCart}
              className="w-full md:w-auto flex items-center justify-center gap-3 bg-charcoal text-cream px-10 py-4 font-semibold hover:bg-terracotta transition"
            >
              <FiShoppingBag size={18} />
              {added ? 'ADDED TO CART' : 'ADD TO CART'}
            </button>

            {added && (
              <p className="text-sm text-dusty mt-4">
                <Link href="/cart" className="text-terracotta font-semibold">
                  View cart
                </Link>{' '}
                to checkout.
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
