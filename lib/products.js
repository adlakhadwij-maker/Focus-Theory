// Mock product catalog. Replace with a Firebase Firestore query once
// products are managed in the console (see SETUP_GUIDE.md).
export const PRODUCTS = [
  {
    id: '1',
    name: 'Premium Embroidered Linen Shirt - Cream',
    price: 4999,
    originalPrice: 6499,
    category: 'shirts',
    images: ['https://images.unsplash.com/photo-1596215899969-4d10bcf1f178?w=800&h=960&fit=crop'],
    colors: ['cream', 'ivory', 'terracotta'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.8,
    description:
      'Handcrafted linen shirt with traditional Jaipur embroidery, cut for a relaxed, breathable fit.',
  },
  {
    id: '2',
    name: 'Handcrafted Linen Jacket - Charcoal',
    price: 8999,
    originalPrice: 11999,
    category: 'jackets',
    images: ['https://images.unsplash.com/photo-1596822293522-5ee06b9881f6?w=800&h=960&fit=crop'],
    colors: ['charcoal', 'gold'],
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 5,
    description:
      'A structured linen jacket finished with hand-stitched gold embroidery detailing.',
  },
  {
    id: '3',
    name: 'Embroidered Linen Vest - Gold',
    price: 5999,
    category: 'vests',
    images: ['https://images.unsplash.com/photo-1596216207906-981a455cc6d7?w=800&h=960&fit=crop'],
    colors: ['cream', 'gold', 'terracotta'],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    rating: 4.9,
    description: 'A lightweight embroidered vest, layerable for every season.',
  },
  {
    id: '4',
    name: 'Premium Linen Trousers - Cream',
    price: 3999,
    originalPrice: 4999,
    category: 'pants',
    images: ['https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=800&h=960&fit=crop'],
    colors: ['cream', 'charcoal'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    rating: 4.7,
    description: 'Tailored linen trousers with a comfortable, breathable drape.',
  },
  {
    id: '5',
    name: 'Luxury Embroidered Shirt - Terracotta',
    price: 5499,
    category: 'shirts',
    images: ['https://images.unsplash.com/photo-1596215899969-4d10bcf1f178?w=800&h=960&fit=crop'],
    colors: ['terracotta', 'gold'],
    sizes: ['S', 'M', 'L', 'XL'],
    rating: 4.8,
    description: 'A statement shirt featuring bold terracotta and gold embroidery work.',
  },
];

export const getProductById = (id) => PRODUCTS.find((p) => p.id === id);
