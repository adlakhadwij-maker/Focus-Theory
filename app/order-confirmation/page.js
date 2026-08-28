import Link from 'next/link';

export const metadata = {
  title: 'Order Confirmed - VINOS',
};

export default function OrderConfirmationPage() {
  return (
    <div className="min-h-screen bg-cream py-24 px-6 flex items-center justify-center">
      <div className="max-w-xl mx-auto text-center bg-linen border border-beige p-16">
        <div className="text-gold text-6xl mb-6">&#10003;</div>
        <h1 className="text-4xl font-serif mb-4">Order Confirmed</h1>
        <p className="text-dusty text-lg mb-10">
          Thank you for your purchase. A confirmation email with your order details is on its
          way.
        </p>
        <Link
          href="/shop"
          className="inline-block bg-charcoal text-cream px-8 py-4 font-semibold hover:bg-terracotta transition"
        >
          CONTINUE SHOPPING
        </Link>
      </div>
    </div>
  );
}
