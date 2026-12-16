import products from '@/data/products.json';
import StoreClient from './storeClient';

export const iframeHeight = '800px';
export const description = 'Browse the New English store.';

interface StorePageProps {
  searchParams: Promise<{ category?: string | string[] }>;
}

export default async function StorePage({ searchParams }: StorePageProps) {
  const categories = [...new Set(products.map(product => product.category))];
  const params = await searchParams;
  const requestedCategory = Array.isArray(params.category)
    ? params.category[0]
    : params.category;
  const initialCategory = requestedCategory && categories.includes(requestedCategory)
    ? requestedCategory
    : categories[0];

  return <StoreClient key={initialCategory} categories={categories} initialCategory={initialCategory} />;
}
