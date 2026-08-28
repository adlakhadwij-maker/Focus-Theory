'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { motion } from 'framer-motion';
import { PRODUCTS } from '@/lib/products';

export default function Home() {
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Replace with a Firebase query once products live in Firestore.
    setFeaturedProducts(PRODUCTS.slice(0, 4));
    setIsLoading(false);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8 },
    },
  };

  return (
    <>
      {/* Hero Section */}
      <section className="relative h-screen bg-charcoal text-cream overflow-hidden flex items-center justify-center">
        {/* Background Image Overlay */}
        <div
          className="absolute inset-0 bg-cover bg-center opacity-20"
          style={{
            backgroundImage: 'url(https://images.unsplash.com/photo-1596807872859-b0c1f3a80d90?w=1200&h=800&fit=crop)',
          }}
        />

        {/* Content */}
        <motion.div
          className="relative z-10 text-center max-w-2xl mx-auto px-6"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
        >
          <motion.h1
            className="text-6xl md:text-7xl font-serif font-bold mb-6 leading-tight"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            Heritage Meets<br />
            <span className="text-gold">Modern Elegance</span>
          </motion.h1>

          <motion.p
            className="text-lg text-beige mb-12 leading-relaxed"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4, duration: 0.8 }}
          >
            Discover premium linen clothing crafted with traditional Jaipur embroidery. Each piece tells a story of heritage, quality, and timeless style.
          </motion.p>

          <motion.div
            className="flex gap-6 justify-center flex-wrap"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
          >
            <Link
              href="/shop"
              className="bg-gold text-charcoal px-8 py-4 font-semibold hover:bg-cream transition"
            >
              EXPLORE COLLECTION
            </Link>
            <Link
              href="/about"
              className="border-2 border-cream text-cream px-8 py-4 font-semibold hover:bg-cream hover:text-charcoal transition"
            >
              OUR STORY
            </Link>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <p className="text-beige text-sm mb-2">Scroll to explore</p>
          <svg className="w-6 h-6 mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
          </svg>
        </motion.div>
      </section>

      {/* Featured Collection */}
      <section className="py-24 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div
            className="text-center mb-16"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-serif mb-4">Featured Collection</h2>
            <p className="text-dusty text-lg">Handpicked pieces that exemplify our craftsmanship</p>
          </motion.div>

          {!isLoading && (
            <motion.div
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
            >
              {featuredProducts.map((product) => (
                <motion.div key={product.id} variants={itemVariants}>
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}

          {isLoading && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="bg-beige h-96 animate-pulse rounded-lg" />
              ))}
            </div>
          )}

          <motion.div
            className="text-center mt-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <Link
              href="/shop"
              className="inline-block border-2 border-charcoal text-charcoal px-8 py-4 font-semibold hover:bg-charcoal hover:text-cream transition"
            >
              VIEW ALL PRODUCTS
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Craftsmanship Section */}
      <section className="py-24 px-6 bg-linen">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <motion.div
              className="h-96 bg-beige rounded-lg overflow-hidden"
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <img
                src="https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&h=600&fit=crop"
                alt="Embroidery craftsmanship"
                className="w-full h-full object-cover"
              />
            </motion.div>

            {/* Content */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-serif mb-6">Traditional Craftsmanship</h2>
              <p className="text-dusty text-lg mb-6 leading-relaxed">
                Each piece is meticulously crafted by skilled artisans in Jaipur, using traditional embroidery techniques passed down through generations. We believe in preserving heritage while creating modern, wearable art.
              </p>

              <ul className="space-y-4 mb-8">
                <li className="flex items-start gap-4">
                  <span className="text-gold text-2xl font-bold">✓</span>
                  <span>Handcrafted embroidery by master artisans</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-gold text-2xl font-bold">✓</span>
                  <span>Premium quality linen blends</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-gold text-2xl font-bold">✓</span>
                  <span>Sustainable and ethical production</span>
                </li>
                <li className="flex items-start gap-4">
                  <span className="text-gold text-2xl font-bold">✓</span>
                  <span>Every piece is unique and limited</span>
                </li>
              </ul>

              <Link
                href="/craftsmanship"
                className="inline-block border-2 border-charcoal text-charcoal px-8 py-3 font-semibold hover:bg-charcoal hover:text-cream transition"
              >
                LEARN MORE
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-24 px-6 bg-charcoal text-cream">
        <motion.div
          className="max-w-2xl mx-auto text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl font-serif mb-4">Stay Connected</h2>
          <p className="text-beige mb-8">Subscribe to get updates on new collections and exclusive offers</p>

          <form className="flex gap-4 flex-col md:flex-row">
            <input
              type="email"
              placeholder="Enter your email"
              className="flex-1 px-6 py-4 bg-cream text-charcoal placeholder-dusty focus:outline-none"
              required
            />
            <button
              type="submit"
              className="bg-gold text-charcoal px-8 py-4 font-semibold hover:bg-cream transition"
            >
              SUBSCRIBE
            </button>
          </form>
        </motion.div>
      </section>
    </>
  );
}
