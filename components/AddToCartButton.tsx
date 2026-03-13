import { useCart } from '@/context/CartContext';
import type { Product } from '@/types/product';

type AddToCartButtonProps = {
  product: Product;
  label?: string;
  className?: string;
};

const AddToCartButton = ({ product, label = 'Add to cart', className = '' }: AddToCartButtonProps) => {
  const { addToCart } = useCart();

  return (
    <button
      data-exp-cta-button="true"
      type="button"
      onClick={() => addToCart(product)}
      className={`rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-brand-500 ${className}`}
    >
      {label}
    </button>
  );
};

export default AddToCartButton;
