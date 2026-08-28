# 🚀 VINOS Website - Complete Setup Guide

This guide will walk you through setting up and deploying your Vinos e-commerce website.

## 📋 Prerequisites Checklist

Before you start, make sure you have:
- [ ] Node.js 18+ installed
- [ ] A GitHub account (to host code)
- [ ] A Firebase account (for backend)
- [ ] A Razorpay account (for payments)
- [ ] A Vercel account (for hosting)

---

## Step 1: Firebase Setup (Database & Authentication)

### Create Firebase Project

1. Go to [Firebase Console](https://console.firebase.google.com)
2. Click "Create a new project"
3. Name it "Vinos"
4. Enable Google Analytics (optional)
5. Click "Create project"

### Setup Firestore Database

1. In Firebase console, go to "Firestore Database"
2. Click "Create database"
3. Select "Start in production mode"
4. Choose region closest to your users
5. Click "Enable"

### Setup Authentication

1. Go to "Authentication"
2. Click "Get started"
3. Enable "Email/Password" authentication
4. Save these settings

### Get Firebase Credentials

1. Go to Project Settings (⚙️ icon)
2. Under "Your apps", click "Web"
3. Copy your config object:

```javascript
{
  apiKey: "...",
  authDomain: "...",
  projectId: "...",
  storageBucket: "...",
  messagingSenderId: "...",
  appId: "..."
}
```

4. Save these for later

### Setup Storage (for product images)

1. Go to "Storage"
2. Click "Get started"
3. Set rules to:
```
rules_version = '2';
service firebase.storage {
  match /b/{bucket}/o {
    match /products/{allPaths=**} {
      allow read: if true;
      allow write: if request.auth != null;
    }
  }
}
```
4. Click "Publish"

---

## Step 2: Razorpay Setup (Payment Gateway)

### Create Razorpay Account

1. Go to [Razorpay Dashboard](https://dashboard.razorpay.com)
2. Sign up for a new account
3. Complete KYC verification
4. Go to "Settings" → "API Keys"
5. Copy your:
   - **Key ID** (Public key)
   - **Key Secret** (Private key - keep this secret!)

### Test Mode

For development, make sure you're in **Test Mode**:
- Test cards provided by Razorpay can be used
- No real money is charged

---

## Step 3: Setup Local Development

### Clone/Setup Project

```bash
# Create project directory
mkdir vinos-website
cd vinos-website

# Copy all project files here
# (Copy the files we created)
```

### Install Dependencies

```bash
npm install
```

### Configure Environment Variables

1. Create `.env.local` file:

```bash
cp .env.local.example .env.local
```

2. Open `.env.local` and fill in your credentials:

```env
# Firebase (from Step 1)
NEXT_PUBLIC_FIREBASE_API_KEY=your_api_key
NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
NEXT_PUBLIC_FIREBASE_PROJECT_ID=your_project_id
NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your_project.appspot.com
NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
NEXT_PUBLIC_FIREBASE_APP_ID=your_app_id

# Razorpay (from Step 2)
NEXT_PUBLIC_RAZORPAY_KEY=your_public_key_id
RAZORPAY_KEY_SECRET=your_private_key_secret
```

### Run Development Server

```bash
npm run dev
```

Visit `http://localhost:3000` 🎉

---

## Step 4: Add Your Products (Firebase)

### Add Products to Firestore

1. Go to Firebase Console → Firestore Database
2. Click "Start collection"
3. Name it `products`
4. Click "Auto ID" and add your first product:

```json
{
  "id": "product-1",
  "name": "Premium Embroidered Linen Shirt",
  "price": 4999,
  "originalPrice": 6499,
  "category": "shirts",
  "images": ["image-url-1", "image-url-2"],
  "colors": ["cream", "gold", "terracotta"],
  "sizes": ["XS", "S", "M", "L", "XL", "XXL"],
  "description": "Handcrafted linen shirt with traditional Jaipur embroidery",
  "inStock": true,
  "rating": 4.8,
  "reviews": 24
}
```

Add more products by clicking "Add document" in the products collection.

---

## Step 5: Deploy to GitHub

### Push Code to GitHub

1. Create a new repository on GitHub:
   - Go to [GitHub New Repo](https://github.com/new)
   - Name: `vinos-website`
   - Description: "Premium e-commerce website for Vinos"
   - Click "Create repository"

2. Initialize and push:

```bash
git init
git add .
git commit -m "Initial commit: Vinos e-commerce website"
git branch -M main
git remote add origin https://github.com/yourusername/vinos-website.git
git push -u origin main
```

---

## Step 6: Deploy to Vercel

### Setup Vercel Hosting

1. Go to [Vercel Dashboard](https://vercel.com/dashboard)
2. Click "New Project"
3. Select your GitHub repository
4. Configure:
   - Framework: Next.js
   - Root Directory: ./
   - Click "Deploy"

### Add Environment Variables in Vercel

1. In Vercel, go to your project
2. Go to "Settings" → "Environment Variables"
3. Add all variables from your `.env.local` file:
   - `NEXT_PUBLIC_FIREBASE_API_KEY`
   - `NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN`
   - `NEXT_PUBLIC_FIREBASE_PROJECT_ID`
   - `NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET`
   - `NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID`
   - `NEXT_PUBLIC_FIREBASE_APP_ID`
   - `NEXT_PUBLIC_RAZORPAY_KEY`
   - `RAZORPAY_KEY_SECRET`

4. Click "Deploy"

Your website is now live! 🎉

---

## Step 7: Setup Custom Domain (Optional)

1. In Vercel, go to project "Settings" → "Domains"
2. Add your domain (e.g., vinos.com)
3. Follow instructions to add DNS records
4. Wait for DNS propagation (24-48 hours)

---

## Step 8: Setup Email Notifications (Optional)

### Firebase Cloud Functions

To send order confirmation emails:

1. Install Firebase CLI:
```bash
npm install -g firebase-tools
firebase login
firebase init functions
```

2. Add email function in `functions/index.js`

3. Deploy:
```bash
firebase deploy --only functions
```

---

## Testing Checklist

### Before Going Live

- [ ] Test homepage loading
- [ ] Test product filtering
- [ ] Add product to cart
- [ ] Test checkout with Razorpay test card:
  - Card: 4111 1111 1111 1111
  - Expiry: Any future date
  - CVV: Any 3 digits
- [ ] Test on mobile devices
- [ ] Test on different browsers (Chrome, Safari, Firefox)
- [ ] Verify all images load correctly
- [ ] Check payment confirmation email
- [ ] Test 404 page

---

## Monitoring & Maintenance

### Weekly Checks

- [ ] Monitor Firebase usage
- [ ] Check Razorpay transactions
- [ ] Review error logs in Vercel
- [ ] Check website performance

### Monthly Tasks

- [ ] Update product inventory
- [ ] Review customer feedback
- [ ] Check analytics
- [ ] Update product descriptions/images

---

## Troubleshooting

### Products Not Showing

**Problem**: Products appear on shop page but not loading
- **Solution**: Check Firestore security rules, verify collection name is `products`

### Payment Not Working

**Problem**: Razorpay button not working
- **Solution**: Check API key in `.env.local`, ensure test mode is enabled

### Images Not Loading

**Problem**: Product images show as broken
- **Solution**: Verify image URLs in Firebase, check Firebase Storage rules

### Vercel Deploy Fails

**Problem**: Deployment error
- **Solution**: Check logs in Vercel, verify environment variables are set correctly

---

## Performance Tips

1. **Optimize Images**
   - Use WebP format
   - Compress images before uploading
   - Use CDN for image hosting

2. **Database Optimization**
   - Index frequently searched fields in Firestore
   - Archive old orders
   - Clean up test data

3. **Frontend Performance**
   - Enable Image optimization in Next.js
   - Use lazy loading
   - Minify CSS/JS

---

## Security Checklist

- [ ] Never commit `.env.local` to GitHub
- [ ] Keep Razorpay private key secret
- [ ] Enable HTTPS (automatic with Vercel)
- [ ] Setup Firebase security rules
- [ ] Regular security updates for dependencies
- [ ] Monitor for suspicious activities

---

## Support & Resources

- **Firebase Docs**: https://firebase.google.com/docs
- **Razorpay Docs**: https://razorpay.com/docs
- **Next.js Docs**: https://nextjs.org/docs
- **Vercel Docs**: https://vercel.com/docs

---

## Next Steps

After deployment:
1. Setup email marketing (Mailchimp, SendGrid)
2. Add analytics (Google Analytics)
3. Setup customer support (Intercom, Zendesk)
4. Create admin dashboard for product management
5. Implement order tracking system
6. Add social media integration

---

**Congratulations! Your Vinos website is live! 🎉**

For support, contact: hello@vinos.com
