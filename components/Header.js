'use client';

import { useState } from 'react';
import Link from 'next/link';
import { useCart } from '@/lib/store';
import { FiSearch, FiShoppingBag, FiMenu, FiX } from 'react-icons/fi';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);
  const cartCount = useCart((state) => state.getCartCount());

  const toggleMenu = () => setIsOpen(!isOpen);

  return (
    <header className="bg-cream sticky top-0 z-50 border-b border-beige">
      <nav className="max-w-7xl mx-auto px-6 py-6 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-3xl font-serif font-bold text-charcoal hover:text-terracotta transition">
          VINOS
        </Link>

        {/* Navigation - Desktop */}
        <div className="hidden md:flex gap-12 items-center">
          <Link href="/shop" className="text-sm font-medium text-charcoal hover:text-terracotta transition">
            SHOP
          </Link>
          <Link href="/about" className="text-sm font-medium text-charcoal hover:text-terracotta transition">
            ABOUT
          </Link>
          <Link href="/craftsmanship" className="text-sm font-medium text-charcoal hover:text-terracotta transition">
            CRAFTSMANSHIP
          </Link>
          <Link href="/contact" className="text-sm font-medium text-charcoal hover:text-terracotta transition">
            CONTACT
          </Link>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-6">
          <button className="text-charcoal hover:text-terracotta transition p-2">
            <FiSearch size={20} />
          </button>

          <Link href="/cart" className="relative p-2">
            <FiShoppingBag size={20} className="text-charcoal hover:text-terracotta transition" />
            {cartCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-terracotta text-cream text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu Button */}
          <button onClick={toggleMenu} className="md:hidden text-charcoal p-2">
            {isOpen ? <FiX size={24} /> : <FiMenu size={24} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-cream border-t border-beige py-4 px-6 space-y-4 animate-slideDown">
          <Link href="/shop" className="block text-sm font-medium text-charcoal hover:text-terracotta">
            SHOP
          </Link>
          <Link href="/about" className="block text-sm font-medium text-charcoal hover:text-terracotta">
            ABOUT
          </Link>
          <Link href="/craftsmanship" className="block text-sm font-medium text-charcoal hover:text-terracotta">
            CRAFTSMANSHIP
          </Link>
          <Link href="/contact" className="block text-sm font-medium text-charcoal hover:text-terracotta">
            CONTACT
          </Link>
        </div>
      )}
    </header>
  );
}
