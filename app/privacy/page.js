export const metadata = {
  title: 'Privacy Policy - VINOS',
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-cream py-24 px-6">
      <div className="max-w-3xl mx-auto space-y-8 text-dusty leading-relaxed">
        <h1 className="text-5xl font-serif mb-4 text-charcoal">Privacy Policy</h1>
        <p>
          VINOS respects your privacy. This policy explains what information we collect, how we
          use it, and the choices you have.
        </p>
        <section>
          <h2 className="text-2xl font-serif text-charcoal mb-3">Information We Collect</h2>
          <p>
            We collect information you provide directly, such as your name, email, shipping
            address, and payment details when you place an order or sign up for our newsletter.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-serif text-charcoal mb-3">How We Use Your Information</h2>
          <p>
            We use your information to process orders, communicate with you about your purchases,
            and, with your consent, send updates about new collections and offers.
          </p>
        </section>
        <section>
          <h2 className="text-2xl font-serif text-charcoal mb-3">Data Security</h2>
          <p>
            Payments are processed securely through Razorpay. We do not store your full payment
            details on our servers.
          </p>
        </section>
        <p>Questions about this policy? Contact us at hello@vinos.com.</p>
      </div>
    </div>
  );
}
