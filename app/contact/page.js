'use client';

import { useState } from 'react';

export default function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-cream py-24 px-6">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-5xl font-serif mb-4">Contact Us</h1>
        <p className="text-dusty text-lg mb-12">
          Have a question about an order, a product, or a collaboration? We&apos;d love to hear
          from you.
        </p>

        {submitted ? (
          <div className="bg-linen border border-beige p-8 text-center">
            <p className="text-2xl font-serif mb-2">Thank you!</p>
            <p className="text-dusty">Your message has been received. We&apos;ll be in touch soon.</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-sm font-semibold mb-2 text-charcoal">Name</label>
              <input type="text" required placeholder="Your name" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-charcoal">Email</label>
              <input type="email" required placeholder="you@example.com" />
            </div>
            <div>
              <label className="block text-sm font-semibold mb-2 text-charcoal">Message</label>
              <textarea rows={5} required placeholder="How can we help?" />
            </div>
            <button
              type="submit"
              className="bg-charcoal text-cream px-8 py-4 font-semibold hover:bg-terracotta transition"
            >
              SEND MESSAGE
            </button>
          </form>
        )}

        <div className="mt-16 border-t border-beige pt-8 text-dusty">
          <p className="mb-2">
            Email:{' '}
            <a href="mailto:hello@vinos.com" className="text-terracotta">
              hello@vinos.com
            </a>
          </p>
          <p className="mb-2">
            Phone:{' '}
            <a href="tel:+919876543210" className="text-terracotta">
              +91 98765 43210
            </a>
          </p>
          <p>Jaipur, India</p>
        </div>
      </div>
    </div>
  );
}
