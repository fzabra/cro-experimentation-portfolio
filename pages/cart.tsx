import Link from 'next/link';
import CartSummary from '@/components/CartSummary';
import Price from '@/components/Price';
import { useCart } from '@/context/CartContext';

const CartPage = () => {
  const { items, subtotal, updateQuantity, removeFromCart } = useCart();

  if (items.length === 0) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-sm">
        <h1 className="text-2xl font-semibold text-slate-900">Your cart is empty</h1>
        <p className="mt-2 text-slate-600">Add some products and start your checkout flow.</p>
        <Link href="/" className="mt-4 inline-block rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white">
          Browse products
        </Link>
      </section>
    );
  }

  return (
    <section className="grid gap-6 lg:grid-cols-[1fr_320px]">
      <div className="space-y-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900">Your Cart</h1>
        {items.map((item) => (
          <article
            key={item.product.id}
            className="flex flex-col gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:flex-row"
          >
            <img src={item.product.image} alt={item.product.name} className="h-28 w-full rounded-lg object-cover sm:w-36" />
            <div className="flex flex-1 flex-col justify-between gap-2">
              <div className="flex flex-wrap items-start justify-between gap-2">
                <h2 className="text-lg font-semibold text-slate-900">{item.product.name}</h2>
                <Price amount={item.product.price} />
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <label className="text-sm text-slate-600" htmlFor={`qty-${item.product.id}`}>
                  Qty
                </label>
                <input
                  id={`qty-${item.product.id}`}
                  type="number"
                  min={1}
                  value={item.quantity}
                  onChange={(event) => updateQuantity(item.product.id, Number(event.target.value))}
                  className="w-20 rounded-md border border-slate-300 px-2 py-1 text-sm"
                />
                <button
                  type="button"
                  onClick={() => removeFromCart(item.product.id)}
                  className="text-sm font-medium text-rose-600 hover:text-rose-500"
                >
                  Remove
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
      <div className="space-y-4">
        <CartSummary subtotal={subtotal} />
        <Link href="/checkout" className="block rounded-lg bg-slate-900 px-4 py-3 text-center text-sm font-medium text-white">
          Proceed to Checkout
        </Link>
      </div>
    </section>
  );
};

export default CartPage;
