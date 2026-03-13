import { FormEvent, useState } from 'react';
import Link from 'next/link';
import CartSummary from '@/components/CartSummary';
import { useCart } from '@/context/CartContext';
import { trackEvent } from '@/lib/analytics';

const CheckoutPage = () => {
  const { items, subtotal, clearCart } = useCart();
  const [completed, setCompleted] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    trackEvent('checkout_completed', {
      items: items.length,
      subtotal
    });
    clearCart();
    setCompleted(true);
  };

  if (completed) {
    return (
      <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 text-center">
        <h1 className="text-2xl font-semibold text-emerald-900">Order placed (simulation)</h1>
        <p className="mt-2 text-emerald-800">
          This checkout is fake and intended for CRO portfolio experiments.
        </p>
        <Link href="/" className="mt-4 inline-block rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white">
          Back to Store
        </Link>
      </section>
    );
  }

  if (items.length === 0) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">No items to checkout</h1>
        <p className="mt-2 text-slate-600">Go back to the store and add products first.</p>
        <Link href="/" className="mt-4 inline-block rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white">
          Browse products
        </Link>
      </section>
    );
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <form onSubmit={handleSubmit} className="space-y-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Checkout</h1>
        <p className="text-sm text-slate-600">Demo checkout form with fake conversion tracking.</p>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="name">
            Full name
          </label>
          <input id="name" required className="w-full rounded-lg border border-slate-300 px-3 py-2" />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="email">
            Email
          </label>
          <input id="email" type="email" required className="w-full rounded-lg border border-slate-300 px-3 py-2" />
        </div>

        <div>
          <label className="mb-1 block text-sm font-medium text-slate-700" htmlFor="address">
            Address
          </label>
          <input id="address" required className="w-full rounded-lg border border-slate-300 px-3 py-2" />
        </div>

        <button type="submit" className="w-full rounded-lg bg-slate-900 px-4 py-3 text-sm font-medium text-white">
          Complete Order
        </button>
      </form>
      <CartSummary subtotal={subtotal} />
    </section>
  );
};

export default CheckoutPage;
