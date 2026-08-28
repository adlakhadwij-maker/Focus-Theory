export const metadata = {
  title: 'FAQ - VINOS',
};

const faqs = [
  {
    q: 'What sizes do you offer?',
    a: 'Our garments are available from XS to XXL. Each product page includes a detailed size guide.',
  },
  {
    q: 'How do I care for my linen clothing?',
    a: 'We recommend gentle machine wash in cold water and hanging to dry to preserve the embroidery and fabric quality.',
  },
  {
    q: 'Do you ship internationally?',
    a: 'Currently we ship within India. International shipping is coming soon — sign up for our newsletter to be notified.',
  },
  {
    q: 'What payment methods do you accept?',
    a: 'We accept all major cards, UPI, net banking, and wallets through our secure Razorpay checkout.',
  },
  {
    q: 'Can I return or exchange an item?',
    a: 'Yes, we offer a 30-day returns and exchange policy. See our Shipping & Returns page for details.',
  },
];

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-cream py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <h1 className="text-5xl font-serif mb-12">Frequently Asked Questions</h1>

        <div className="space-y-8">
          {faqs.map((item) => (
            <div key={item.q} className="border-b border-beige pb-8">
              <h3 className="text-xl font-serif text-charcoal mb-2">{item.q}</h3>
              <p className="text-dusty leading-relaxed">{item.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
