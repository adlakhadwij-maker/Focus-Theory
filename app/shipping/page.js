export const metadata = {
  title: 'Shipping & Returns - VINOS',
};

export default function ShippingPage() {
  return (
    <div className="min-h-screen bg-cream py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-5xl font-serif mb-8">Shipping & Returns</h1>

        <div className="space-y-10 text-dusty leading-relaxed">
          <section>
            <h2 className="text-2xl font-serif text-charcoal mb-3">Shipping</h2>
            <p>
              We offer free shipping on all orders over &#8377;5,000. Orders below that amount
              incur a flat &#8377;200 shipping fee. Orders are typically dispatched within 2-3
              business days and delivered within 5-7 business days across India.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-serif text-charcoal mb-3">Returns</h2>
            <p>
              We offer a 30-day returns policy on all unworn, unwashed items with original tags
              attached. To start a return, contact us at hello@vinos.com with your order number.
            </p>
          </section>
          <section>
            <h2 className="text-2xl font-serif text-charcoal mb-3">Exchanges</h2>
            <p>
              Need a different size or color? We&apos;re happy to exchange any item within 30
              days of delivery, subject to availability.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
