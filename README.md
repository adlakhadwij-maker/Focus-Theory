# VINOS - Premium Linen E-Commerce Website

A luxury e-commerce platform for Vinos, showcasing premium linen clothing with traditional Jaipur embroidery. Built with Next.js, React, Tailwind CSS, Firebase, and Razorpay.

## 🎨 Design Philosophy

**Minimalist Elegance with Jaipur Heritage**
- Warm, earthy color palette inspired by Jaipur ceramics and textiles
- Clean, minimal design with ample whitespace
- Premium typography and subtle animations
- Emphasis on product imagery and craftsmanship

## 🛠️ Tech Stack

- **Frontend**: Next.js 14, React 18, Tailwind CSS
- **State Management**: Zustand
- **Animations**: Framer Motion
- **Backend**: Firebase (Firestore, Authentication, Storage)
- **Payments**: Razorpay (Indian payment gateway)
- **Hosting**: Vercel (recommended for Next.js)
- **Icons**: React Icons

## 📦 Project Structure

```
vinos-website/
├── app/
│   ├── layout.js           # Root layout
│   ├── page.js             # Homepage
│   ├── shop/
│   │   └── page.js         # Product listing
│   ├── product/
│   │   └── [id]/page.js    # Product details
│   ├── cart/
│   │   └── page.js         # Shopping cart
│   ├── checkout/
│   │   └── page.js         # Checkout
│   └── ...other pages
├── components/
│   ├── Header.js           # Navigation
│   ├── Footer.js           # Footer
│   ├── ProductCard.js      # Product card
│   └── ...other components
├── lib/
│   ├── firebase.js         # Firebase config
│   ├── store.js            # Zustand stores
│   └── utils.js            # Utilities
├── styles/
│   └── globals.css         # Global styles
├── public/                 # Static assets
└── ...config files
```

## 🚀 Getting Started

### Prerequisites
- Node.js 18+
- npm or yarn
- Firebase account
- Razorpay account

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/vinos-website.git
   cd vinos-website
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```

   Then fill in your Firebase and Razorpay credentials in `.env.local`

4. **Start development server**
   ```bash
   npm run dev
   ```

   Visit `http://localhost:3000` to see the website

## 🔧 Configuration

### Firebase Setup

1. Create a Firebase project at [firebase.google.com](https://firebase.google.com)
2. Create a Firestore database
3. Enable Authentication (Email/Password)
4. Create a Storage bucket
5. Copy your Firebase config credentials to `.env.local`

### Razorpay Setup

1. Create a Razorpay account at [razorpay.com](https://razorpay.com)
2. Get your API keys from the dashboard
3. Add your public key to `.env.local`

### Color Palette

The website uses a custom Jaipur-inspired color palette:

```
- Cream: #FAF8F3 (primary background)
- Beige: #E8DCC8 (accents)
- Terracotta: #B85C3C (primary accent)
- Gold: #D4A574 (luxury accent)
- Charcoal: #2C2C2C (text)
```

## 📄 Pages

### Public Pages
- **Home** (`/`) - Hero section, featured products, newsletter signup
- **Shop** (`/shop`) - Full product catalog with filters
- **Product Details** (`/product/[id]`) - Individual product page
- **Cart** (`/cart`) - Shopping cart management
- **About** (`/about`) - Brand story
- **Craftsmanship** (`/craftsmanship`) - Production process
- **Contact** (`/contact`) - Contact form

### E-Commerce Features

- ✅ Product catalog with filtering
- ✅ Shopping cart (persistent with Zustand)
- ✅ Checkout flow
- ✅ Payment integration (Razorpay)
- ✅ Product reviews and ratings
- ✅ Wishlist functionality
- ✅ Order tracking

## 🛒 Shopping Features

### Product Filters
- Category (Shirts, Jackets, Vests & Coats, Pants)
- Size (XS, S, M, L, XL, XXL)
- Color (Cream, Ivory, Terracotta, Gold, Charcoal)
- Price range

### Cart Management
- Add/remove products
- Update quantities
- Persistent cart (localStorage)
- Real-time price calculation
- Free shipping over ₹5,000

### Checkout
- Cart summary
- Shipping & tax calculation
- Razorpay payment integration
- Order confirmation

## 🎨 Customization

### Adding Products

Products can be added via Firebase Firestore:

```javascript
{
  id: "unique-id",
  name: "Product Name",
  price: 4999,
  originalPrice: 6499,
  category: "shirts",
  images: ["url1", "url2"],
  colors: ["cream", "gold"],
  sizes: ["S", "M", "L"],
  description: "Product description",
  rating: 4.8,
  inStock: true
}
```

### Modifying Colors

Edit `tailwind.config.js` to change the color scheme:

```javascript
colors: {
  cream: '#FAF8F3',
  beige: '#E8DCC8',
  // ... add your custom colors
}
```

## 📱 Responsive Design

The website is fully responsive:
- Mobile: 320px and up
- Tablet: 768px and up
- Desktop: 1024px and up
- Large screens: 1280px and up

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. Push your code to GitHub
2. Connect your GitHub repo to Vercel
3. Add environment variables in Vercel settings
4. Deploy!

```bash
vercel deploy
```

### Build for Production

```bash
npm run build
npm start
```

## 🔐 Security

- Environment variables for sensitive data
- Firebase security rules for database access
- Razorpay payment encryption
- No hardcoded API keys
- CORS configuration

## 📊 Performance

- Image optimization with Next.js
- Code splitting and lazy loading
- CSS-in-JS with Tailwind
- Fast API responses with Firebase
- Mobile-optimized assets

## 🐛 Troubleshooting

### Firebase Connection Issues
- Check environment variables
- Verify Firebase project ID
- Check Firestore security rules

### Razorpay Payment Fails
- Verify API keys
- Check payment amount in rupees
- Ensure test mode is enabled

### Styling Issues
- Run `npm run build` to rebuild Tailwind CSS
- Clear browser cache
- Check Tailwind config

## 📝 License

This project is proprietary to Vinos. All rights reserved.

## 📧 Support

For issues or questions:
- Email: hello@vinos.com
- Support: +91 98765 43210

## 🎯 Future Enhancements

- [ ] Admin dashboard for product management
- [ ] Order tracking system
- [ ] User profiles and wishlist
- [ ] Product reviews and ratings
- [ ] Blog section
- [ ] Email notifications
- [ ] Social media integration
- [ ] Multiple payment gateways
- [ ] Inventory management
- [ ] Analytics dashboard

---

Made with ❤️ for Vinos - Celebrating Heritage Fashion
