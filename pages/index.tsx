import ProductCard from '@/components/ProductCard';
import ShippingBanner from '@/components/ShippingBanner';
import products from '@/data/products.json';
import type { Product } from '@/types/product';

const HomePage = () => {
  return (
    <section>
      <ShippingBanner />
      <div className="mb-6 flex items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900">Featured Products</h1>
          <p className="mt-2 text-slate-600">A fake store built for CRO experimentation and A/B test demos.</p>
        </div>
      </div>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {(products as Product[]).map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
};

export default HomePage;
