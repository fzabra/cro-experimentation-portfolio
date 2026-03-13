type CartSummaryProps = {
  subtotal: number;
};

const CartSummary = ({ subtotal }: CartSummaryProps) => {
  const shipping = subtotal >= 75 || subtotal === 0 ? 0 : 6.9;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <h2 className="mb-4 text-lg font-semibold text-slate-900">Order Summary</h2>
      <div className="space-y-2 text-sm text-slate-700">
        <div className="flex justify-between">
          <span>Subtotal</span>
          <span>${subtotal.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span>Shipping</span>
          <span>{shipping === 0 ? 'Free' : `$${shipping.toFixed(2)}`}</span>
        </div>
        <div className="flex justify-between">
          <span>Tax (8%)</span>
          <span>${tax.toFixed(2)}</span>
        </div>
      </div>
      <div className="my-4 border-t border-slate-200" />
      <div className="flex justify-between text-base font-semibold text-slate-900">
        <span>Total</span>
        <span>${total.toFixed(2)}</span>
      </div>
    </aside>
  );
};

export default CartSummary;
