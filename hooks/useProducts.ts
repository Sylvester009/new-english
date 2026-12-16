'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';
import type { Product } from '@/types/product';

interface UseProductsProps {
  category: string;
  search: string;
}

export function useProducts({ category, search }: UseProductsProps) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchProducts() {
      setIsLoading(true);
      setError(null);

      try {
        const supabase = createClient();
        let query = supabase.from('products').select('*');

        if (category && category !== 'all') {
          query = query.eq('category', category);
        }
        if (search.trim()) {
          query = query.ilike('name', `%${search.trim()}%`);
        }

        const { data, error: queryError } = await query.order('created_at', { ascending: false });
        if (queryError) throw new Error(queryError.message);

        if (active) setProducts((data ?? []) as Product[]);
      } catch (cause) {
        if (active) {
          setError(cause instanceof Error ? cause.message : 'Unable to load products.');
          setProducts([]);
        }
      } finally {
        if (active) setIsLoading(false);
      }
    }

    void fetchProducts();
    return () => { active = false; };
  }, [category, search]);

  return { products, isLoading, error };
}
