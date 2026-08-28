'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useCart } from '@/lib/store';
import { formatPrice } from '@/lib/utils';
import { FiTrash2, FiArrowLeft } from 'react-icons/fi';
import { motion } from 'framer-motion';

export default function CartPage() {
  const [isProcessing, setIsProcessing] = useState(false);
  const items = useCart((state) => state.items);
  const removeFromCart = useCart((state) => state.removeFromCart);
  const updateQuantity = useCart((state) => state.updateQuantity);
  const clearCart = useCart((state) => state.clearCart);
  const getTotalPrice = useCart((state) => state.getTotalPrice);

  const totalPrice = getTotalPrice();
  const shippingCost = totalPrice > 0 ? (totalPrice > 5000 ? 0 : 200) : 0;
  const tax = Math.round(totalPrice * 0.05); // 5% tax
  const finalTotal = totalPrice + shippingCost + tax;

  const handleCheckout = async () => {
    if (items.length === 0) return;

    setIsProcessing(true);

    // Initialize Razorpay
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    script.onload = () => {
      const options = {
        key: process.env.NEXT_PUBLIC_RAZORPAY_KEY,
        amount: finalTotal * 100, // Razorpay expects amount in paise
        currency: 'INR',
        name: 'VINOS',
        description: 'Linen Clothing Purchase',
        image: '/logo.png',
        handler: (response) => {
          console.log('Payment successful:', response);
          clearCart();
          alert('Order placed successfully!');
          window.location.href = '/order-confirmation';
        },
        prefill: {
          name: '',
          email: '',
          contact: '',
        },
        theme: {
          color: '#B85C3C',
        },
      };

      const rzp = new window.Razorpay(options);
      rzp.open();
      setIsProcessing(false);
    };
    document.body.appendChild(script);
  };

  return (
    <div className="min-h-screen bg-cream py-12">
      <div className="max-w-6xl mx-auto px-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-12 border-b border-beige pb-6">
          <div>
            <h1 className="text-4xl font-serif mb-2">Shopping Cart</h1>
            <p className="text-dusty">
              {items.length} {items.length === 1 ? 'item' : 'items'} in your cart
            </p>
          </div>

          <Link href="/shop" className="flex items-center gap-2 text-terracotta hover:text-charcoal transition font-semibold">
            <FiArrowLeft />
            Continue Shopping
          </Link>
        </div>

        {items.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Cart Items */}
            <div className="lg:col-span-2">
              <motion.div
                className="space-y-6"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
              >
                {items.map((item, idx) => (
                  <motion.div
                    key={idx}
                    className="flex gap-6 bg-white p-6 border border-beige hover:border-gold transition"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: idx * 0.1 }}
                  >
                    {/* Product Image */}
                    <div className="w-32 h-40 bg-beige flex-shrink-0 overflow-hidden">
                      <img
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    {/* Product Details */}
                    <div className="flex-1">
                      <h3 className="font-serif text-lg font-bold mb-2 text-charcoal">{item.name}</h3>
                      <p className="text-sm text-dusty mb-4">
                        Size: <span className="font-semibold text-charcoal">{item.size}</span>
                      </p>

                      <p className="text-2xl font-bold text-charcoal mb-4">{formatPrice(item.price)}</p>

                      {/* Quantity Selector */}
                      <div className="flex items-center gap-4">
                        <label className="text-sm text-dusty">Quantity:</label>
                        <button
                          onClick={() => updateQuantity(item.id, item.size, Math.max(1, item.quantity - 1))}
                          className="bg-beige text-charcoal px-3 py-1 hover:bg-gold transition font-semibold"
                        >
                          −
                        </button>
                        <span className="w-8 text-center font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.size, item.quantity + 1)}
                          className="bg-beige text-charcoal px-3 py-1 hover:bg-gold transition font-semibold"
                        >
                          +
                        </button>
                      </div>
                    </div>

                    {/* Price & Remove */}
                    <div className="flex flex-col items-end justify-between">
                      <button
                        onClick={() => removeFromCart(item.id, item.size)}
                        className="text-terracotta hover:text-charcoal transition p-2"
                      >
                        <FiTrash2 size={20} />
                      </button>
                      <p className="text-lg font-bold text-charcoal">
                        {formatPrice(item.price * item.quantity)}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </motion.div>
            </div>

            {/* Order Summary */}
            <motion.div
              className="lg:col-span-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="sticky top-24 bg-linen p-8 border border-beige">
                <h2 className="text-2xl font-serif font-bold mb-8 text-charcoal">Order Summary</h2>

                <div className="space-y-4 mb-6 border-b border-beige pb-6">
                  <div className="flex justify-between items-center text-dusty">
                    <span>Subtotal</span>
                    <span className="font-semibold">{formatPrice(totalPrice)}</span>
                  </div>

                  <div className="flex justify-between items-center text-dusty">
                    <span>Shipping</span>
                    <span className="font-semibold">
                      {shippingCost === 0 ? 'FREE' : formatPrice(shippingCost)}
                    </span>
                  </div>

                  <div className="flex justify-between items-center text-dusty">
                    <span>Tax (5%)</span>
                    <span className="font-semibold">{formatPrice(tax)}</span>
                  </div>
                </div>

                <div className="flex justify-between items-center mb-8 text-xl font-bold">
                  <span className="text-charcoal">Total</span>
                  <span className="text-terracotta">{formatPrice(finalTotal)}</span>
                </div>

                <button
                  onClick={handleCheckout}
                  disabled={isProcessing}
                  className="w-full bg-charcoal text-cream py-4 font-semibold hover:bg-terracotta transition disabled:opacity-50"
                >
                  {isProcessing ? 'Processing...' : 'PROCEED TO CHECKOUT'}
                </button>

                <p className="text-xs text-dusty text-center mt-4">
                  Free shipping on orders over ₹5,000
                </p>

                <div className="mt-8 space-y-2 text-xs text-dusty">
                  <p>✓ Secure payments with Razorpay</p>
                  <p>✓ 100% authentic products</p>
                  <p>✓ 30-day returns policy</p>
                </div>

                <button
                  onClick={clearCart}
                  className="w-full mt-6 text-terracotta font-semibold hover:text-charcoal transition"
                >
                  Clear Cart
                </button>
              </div>
            </motion.div>
          </div>
        ) : (
          <motion.div
            className="text-center py-24"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
          >
            <div className="bg-beige rounded-lg p-16">
              <p className="text-3xl font-serif mb-6 text-charcoal">Your cart is empty</p>
              <p className="text-dusty mb-12 text-lg">
                Explore our collection and find something beautiful
              </p>
              <Link
                href="/shop"
                className="inline-block bg-charcoal text-cream px-8 py-4 font-semibold hover:bg-terracotta transition"
              >
                CONTINUE SHOPPING
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}
