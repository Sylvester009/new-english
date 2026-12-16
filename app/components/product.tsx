'use client';

import type { ProductType } from '../data';
import Link from 'next/link';
import Image from 'next/image';
import {useProducts} from '@/hooks/useProducts';
import {useCartStore} from '@/store/cart-store';

type ProductListProps = {
  productType: ProductType;
  search: string;
};

export default function ProductList({productType, search}: ProductListProps) {
  const {products, isLoading, error} = useProducts({
    category: productType,
    search,
  });
  const addToCart = useCartStore(state => state.addToCart);
  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN' }).format(Number(amount) || 0);

  if (isLoading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[24px]" aria-label="Loading products">
        {Array.from({length: 6}).map((_, i) => (
          <div key={i} className="bg-white rounded-xl p-4 animate-pulse">
            <div className="h-40 bg-gray-200 rounded-lg mb-4" />
            <div className="h-4 bg-gray-200 rounded w-3/4 mb-2" />
            <div className="h-4 bg-gray-200 rounded w-1/2" />
          </div>
        ))}
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center" role="alert">
        <p className="text-lg font-semibold text-red-600">Error loading products</p>
        <p className="text-sm text-gray-500 mt-2">{error}</p>
        <button type="button" onClick={() => window.location.reload()} className="mt-4 px-4 py-2 bg-[#974400] text-white rounded-lg hover:opacity-90">
          Retry
        </button>
      </div>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center">
        <p className="text-lg font-semibold text-gray-600">No products found</p>
        <p className="text-sm text-gray-400 mt-2">Try adjusting your search or selecting another category.</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
      {products.map(product => (
        <article key={product.id} className="group bg-[#fffaf5] rounded-2xl p-5 border border-[#eadccf] hover:-translate-y-1 hover:shadow-lg transition-all duration-300">
          <Link href={`/${product.id}`} className="block">
            <div className="relative overflow-hidden rounded-2xl mb-4 aspect-4/3 bg-[#fcf2e3] border border-stone-100">
              {product.image_url ? (
                <Image alt={product.name} src={product.image_url} fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              ) : (
                <div className="flex h-full items-center justify-center text-sm text-[#8a7266]">Image coming soon</div>
              )}
              {product.tag && (
                <span className="absolute top-3 left-3 bg-[#f6edde] text-[#795900] tracking-wider px-3 py-1 rounded-full text-[10px] font-bold uppercase">{product.tag}</span>
              )}
            </div>
            <h3 className="title-sm primary leading-snug line-clamp-2">{product.name}</h3>
          </Link>
          <div className="mt-3 flex justify-between items-center gap-3">
            <span className="text-lg text-[#974400] font-semibold tabular-nums">{formatCurrency(product.price)}</span>
            <button type="button" aria-label={`Add ${product.name} to cart`} onClick={() => addToCart(product)} className="size-10 border border-[#974400] text-[#974400] bg-transparent hover:bg-[#974400] hover:text-white rounded-lg transition-all active:scale-95 flex items-center justify-center">
              <span className="material-symbols-outlined" aria-hidden="true">add</span>
            </button>
          </div>
        </article>
      ))}
    </div>
  );
}
