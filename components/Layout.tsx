import Link from 'next/link';
import { useCart } from '@/context/CartContext';
import ExperimentPanel from '@/components/ExperimentPanel';

type LayoutProps = {
  children: React.ReactNode;
};

const Layout = ({ children }: LayoutProps) => {
  const { itemCount } = useCart();

  return (
    <div className="mx-auto min-h-screen max-w-6xl px-4 py-6 sm:px-6">
      <header className="mb-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <Link href="/" className="text-xl font-bold tracking-tight text-slate-900">
          CRO Store Lab
        </Link>
        <nav className="flex items-center gap-4 text-sm font-medium">
          <Link href="/" className="text-slate-600 hover:text-slate-900">
            Home
          </Link>
          <Link href="/cart" className="text-slate-600 hover:text-slate-900">
            Cart ({itemCount})
          </Link>
          <Link href="/checkout" className="text-slate-600 hover:text-slate-900">
            Checkout
          </Link>
        </nav>
      </header>
      <main>{children}</main>
      <ExperimentPanel />
    </div>
  );
};

export default Layout;
