import Link from 'next/link';
import AddToCartButton from '@/components/AddToCartButton';
import Price from '@/components/Price';
import ReviewStars from '@/components/ReviewStars';
import ScarcityBadge from '@/components/ScarcityBadge';
import type { Product } from '@/types/product';

type ProductCardProps = {
  product: Product;
};

const ProductCard = ({ product }: ProductCardProps) => {
  return (
    <article className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition hover:shadow-md">
      <Link href={`/product/${product.id}`} className="block">
        <img src={product.image} alt={product.name} className="h-56 w-full object-cover" />
      </Link>
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-2">
          <h2 className="text-lg font-semibold text-slate-900">{product.name}</h2>
          <Price amount={product.price} />
        </div>
        <ReviewStars rating={product.rating} reviewCount={product.reviewCount} />
        <p className="text-sm text-slate-600">{product.description}</p>
        <div className="flex items-center justify-between gap-3">
          <ScarcityBadge />
          <AddToCartButton product={product} />
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
