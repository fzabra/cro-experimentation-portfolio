import Link from 'next/link';
import { useRouter } from 'next/router';
import AddToCartButton from '@/components/AddToCartButton';
import Price from '@/components/Price';
import ReviewStars from '@/components/ReviewStars';
import ScarcityBadge from '@/components/ScarcityBadge';
import ShippingBanner from '@/components/ShippingBanner';
import products from '@/data/products.json';
import type { Product } from '@/types/product';

const ProductPage = () => {
  const router = useRouter();
  const { id } = router.query;

  const product = (products as Product[]).find((item) => item.id === id);

  if (!product) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <h1 className="text-xl font-semibold text-slate-900">Product not found</h1>
        <Link href="/" className="mt-4 inline-block text-brand-600 hover:text-brand-500">
          Back to Home
        </Link>
      </section>
    );
  }

  return (
    <section className="space-y-6">
      <ShippingBanner />
      <article className="grid gap-6 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm md:grid-cols-2">
        <img src={product.image} alt={product.name} className="h-full min-h-80 w-full rounded-xl object-cover" />
        <div className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-wide text-slate-500">{product.category}</p>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">{product.name}</h1>
          <ReviewStars rating={product.rating} reviewCount={product.reviewCount} />
          <Price amount={product.price} highlighted className="text-2xl" />
          <p className="text-slate-700">{product.description}</p>
          <ScarcityBadge text="Only 5 items left in stock" />
          <div className="pt-2">
            <AddToCartButton product={product} className="w-full sm:w-auto" />
          </div>
        </div>
      </article>
    </section>
  );
};

export default ProductPage;
