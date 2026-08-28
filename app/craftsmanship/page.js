export const metadata = {
  title: 'Craftsmanship - VINOS',
  description: 'Discover the traditional Jaipur embroidery techniques behind every VINOS garment.',
};

const steps = [
  {
    title: 'Sourcing the Linen',
    description:
      'We source premium linen for its natural texture, breathability, and durability, working only with mills that meet our sustainability standards.',
  },
  {
    title: 'Hand-Drawn Patterns',
    description:
      'Master artisans sketch each embroidery pattern by hand, drawing on motifs passed down through generations of Jaipur textile tradition.',
  },
  {
    title: 'Embroidery by Hand',
    description:
      'Every stitch is placed by hand. A single garment can take days to complete, ensuring each piece is one of a kind.',
  },
  {
    title: 'Quality Inspection',
    description:
      'Before a garment leaves our workshop, it is inspected by hand to guarantee it meets our standard of craftsmanship.',
  },
];

export default function CraftsmanshipPage() {
  return (
    <div className="min-h-screen bg-cream py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-serif mb-4">Craftsmanship</h1>
          <p className="text-dusty text-lg max-w-2xl mx-auto">
            From thread to finished garment, every VINOS piece is a product of traditional
            Jaipur artistry.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
          {steps.map((step, idx) => (
            <div key={step.title} className="bg-linen border border-beige p-8">
              <span className="text-gold text-sm font-bold tracking-widest">
                STEP {idx + 1}
              </span>
              <h3 className="text-2xl font-serif mt-2 mb-3">{step.title}</h3>
              <p className="text-dusty leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
