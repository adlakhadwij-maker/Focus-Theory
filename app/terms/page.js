export const metadata = {
  title: 'Terms & Conditions - VINOS',
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-cream py-24 px-6">
      <div className="max-w-3xl mx-auto space-y-8 text-dusty leading-relaxed">
        <h1 className="text-5xl font-serif mb-4 text-charcoal">Terms & Conditions</h1>
        <p>
          By using the VINOS website and purchasing our products, you agree to the following
          terms.
        </p>
        <section>
          <h2 className="text-2xl font-serif text-charcoal mb-3">Orders</h2>
          <p>
            All orders are subject to availability. We reserve the right to refuse or cancel any
            order at our discretion.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-serif text-charcoal mb-3">Pricing</h2>
          <p>
            Prices are listed in Indian Rupees (INR) and are subject to change without notice.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-serif text-charcoal mb-3">Intellectual Property</h2>
          <p>
            All content on this site, including designs, images, and text, is the property of
            VINOS and may not be reproduced without permission.
          </p>
        </section>
        <p>Questions? Contact us at hello@vinos.com.</p>
      </div>
    </div>
  );
}
