'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// The cart page owns the full checkout + Razorpay flow, so this route
// simply forwards visitors there rather than duplicating it.
export default function CheckoutPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/cart');
  }, [router]);

  return null;
}
