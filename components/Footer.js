'use client';

import Link from 'next/link';
import { FiInstagram, FiTwitter, FiFacebook } from 'react-icons/fi';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-charcoal text-cream mt-24">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-serif font-bold mb-4">VINOS</h3>
            <p className="text-beige text-sm leading-relaxed">
              Premium linen clothing with traditional Jaipur embroidery. Crafted for those who appreciate heritage and quality.
            </p>
          </div>

          {/* Shop */}
          <div>
            <h4 className="font-bold text-sm mb-6 text-gold">SHOP</h4>
            <ul className="space-y-3 text-sm text-beige">
              <li>
                <Link href="/shop?category=shirts" className="hover:text-cream transition">
                  Shirts
                </Link>
              </li>
              <li>
                <Link href="/shop?category=jackets" className="hover:text-cream transition">
                  Jackets
                </Link>
              </li>
              <li>
                <Link href="/shop?category=vests" className="hover:text-cream transition">
                  Vests & Coats
                </Link>
              </li>
              <li>
                <Link href="/shop?category=pants" className="hover:text-cream transition">
                  Pants
                </Link>
              </li>
            </ul>
          </div>

          {/* Information */}
          <div>
            <h4 className="font-bold text-sm mb-6 text-gold">INFORMATION</h4>
            <ul className="space-y-3 text-sm text-beige">
              <li>
                <Link href="/about" className="hover:text-cream transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/craftsmanship" className="hover:text-cream transition">
                  Craftsmanship
                </Link>
              </li>
              <li>
                <Link href="/shipping" className="hover:text-cream transition">
                  Shipping & Returns
                </Link>
              </li>
              <li>
                <Link href="/faq" className="hover:text-cream transition">
                  FAQ
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-bold text-sm mb-6 text-gold">CONTACT</h4>
            <ul className="space-y-3 text-sm text-beige">
              <li>
                <a href="mailto:hello@vinos.com" className="hover:text-cream transition">
                  hello@vinos.com
                </a>
              </li>
              <li>
                <a href="tel:+919876543210" className="hover:text-cream transition">
                  +91 98765 43210
                </a>
              </li>
              <li>Jaipur, India</li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-dusty my-12"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center">
          {/* Copyright */}
          <p className="text-sm text-beige mb-6 md:mb-0">
            &copy; {currentYear} Vinos. All rights reserved.
          </p>

          {/* Social Links */}
          <div className="flex gap-6">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-cream transition">
              <FiInstagram size={20} />
            </a>
            <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-cream transition">
              <FiTwitter size={20} />
            </a>
            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" className="text-gold hover:text-cream transition">
              <FiFacebook size={20} />
            </a>
          </div>

          {/* Links */}
          <div className="flex gap-8 text-sm text-beige mt-6 md:mt-0">
            <Link href="/privacy" className="hover:text-cream transition">
              Privacy Policy
            </Link>
            <Link href="/terms" className="hover:text-cream transition">
              Terms & Conditions
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
