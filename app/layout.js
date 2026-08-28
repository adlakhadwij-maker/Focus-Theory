import '@/styles/globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

export const metadata = {
  title: 'VINOS - Premium Linen Clothing',
  description: 'Discover premium linen clothing with traditional Jaipur embroidery. Shop our collection of shirts, jackets, vests, and pants.',
  keywords: 'linen clothing, embroidery, Jaipur, luxury fashion, handcrafted',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
      </head>
      <body className="bg-cream text-charcoal">
        <Header />
        <main className="min-h-screen">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
