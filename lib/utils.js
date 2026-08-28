// Format price to INR
export const formatPrice = (price) => {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    minimumFractionDigits: 0,
  }).format(price);
};

// Format date
export const formatDate = (date) => {
  return new Intl.DateTimeFormat('en-IN', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  }).format(new Date(date));
};

// Capitalize string
export const capitalize = (str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
};

// Generate order ID
export const generateOrderId = () => {
  return `VINOS-${Date.now()}-${Math.floor(Math.random() * 1000)}`;
};

// Calculate discount percentage
export const calculateDiscount = (original, discounted) => {
  return Math.round(((original - discounted) / original) * 100);
};

// Validate email
export const validateEmail = (email) => {
  const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return re.test(email);
};

// Validate phone
export const validatePhone = (phone) => {
  const re = /^[0-9]{10}$/;
  return re.test(phone.replace(/[^0-9]/g, ''));
};

// Truncate text
export const truncateText = (text, maxLength) => {
  if (text.length <= maxLength) return text;
  return text.slice(0, maxLength) + '...';
};

// Debounce function
export const debounce = (func, delay) => {
  let timeoutId;
  return (...args) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
};

// Get initials from name
export const getInitials = (name) => {
  return name
    .split(' ')
    .map((word) => word[0])
    .join('')
    .toUpperCase();
};

// Colors and sizes
export const PRODUCT_COLORS = [
  { name: 'Cream', value: 'cream' },
  { name: 'Ivory', value: 'ivory' },
  { name: 'Terracotta', value: 'terracotta' },
  { name: 'Gold', value: 'gold' },
  { name: 'Charcoal', value: 'charcoal' },
];

export const PRODUCT_SIZES = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];

export const PRODUCT_CATEGORIES = [
  { name: 'Shirts', value: 'shirts' },
  { name: 'Jackets', value: 'jackets' },
  { name: 'Vests & Coats', value: 'vests' },
  { name: 'Pants', value: 'pants' },
];
