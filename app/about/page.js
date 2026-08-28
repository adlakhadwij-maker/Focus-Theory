export const metadata = {
  title: 'About Us - VINOS',
  description: 'The story behind VINOS premium linen clothing and Jaipur heritage craftsmanship.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-cream py-24 px-6">
      <div className="max-w-4xl mx-auto">
        <h1 className="text-5xl font-serif mb-8">Our Story</h1>

        <div className="space-y-6 text-lg text-dusty leading-relaxed">
          <p>
            VINOS was born from a simple belief: that clothing should carry the weight of
            heritage while feeling entirely modern. Founded in Jaipur, a city renowned for
            centuries of textile artistry, we set out to bring traditional embroidery
            techniques to a new generation of wardrobes.
          </p>
          <p>
            Every VINOS piece begins with premium linen, sourced for its breathability and
            timeless texture. From there, our artisans &mdash; many of whom learned their craft
            from parents and grandparents &mdash; hand-embroider each garment using techniques
            passed down through generations.
          </p>
          <p>
            We are not a fast-fashion brand. Each collection is small, considered, and made to
            last. We believe in slow, sustainable production that respects both the people who
            make our clothes and the people who wear them.
          </p>
          <p>
            Today, VINOS is worn by people who value quality over quantity, and story over
            trend. We invite you to explore our collection and discover clothing woven with
            heritage.
          </p>
        </div>
      </div>
    </div>
  );
}
