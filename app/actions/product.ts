'use server';
import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { z } from 'zod';

const ProductSchema = z.object({
  name: z.string().trim().min(2).max(120),
  description: z.string().trim().max(2000).optional().default(''),
  image_url: z.string().trim().url().or(z.literal('')).optional().default(''),
  price: z.number().finite().nonnegative().max(100000000),
  category: z.string().trim().min(1).max(80),
  tags: z.array(z.string().trim().min(1).max(40)).max(20).default([]),
});
type ProductInput = z.input<typeof ProductSchema>;

async function requireAdmin() {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) throw new Error('You must be signed in to perform this action.');

  const { data: profile, error: profileError } = await supabase
    .from('profiles').select('role').eq('id', user.id).single();
  if (profileError || profile?.role !== 'admin') {
    throw new Error('You do not have permission to manage products.');
  }
  return supabase;
}

function invalidateProductViews() {
  revalidatePath('/');
  revalidatePath('/store');
  revalidatePath('/admin/dashboard');
}

export async function createProduct(input: ProductInput) {
  const data = ProductSchema.parse(input);
  const supabase = await requireAdmin();
  const { data: product, error } = await supabase.from('products').insert(data).select().single();
  if (error) throw new Error(error.message);
  invalidateProductViews();
  return product;
}

export async function getProducts() {
  const supabase = await requireAdmin();
  const { data: products, error } = await supabase.from('products').select('*').order('created_at', { ascending: false });
  if (error) throw new Error(error.message);
  return products;
}

export async function getProductById(id: string) {
  if (!id?.trim()) return null;
  const supabase = await createClient();
  const { data: product, error } = await supabase.from('products').select('*').eq('id', id).maybeSingle();
  if (error) {
    console.error('Error fetching product:', error.message);
    return null;
  }
  return product;
}

export async function getProductByCategory(category: string) {
  if (!category?.trim()) return [];
  const supabase = await createClient();
  const { data: products, error } = await supabase.from('products').select('*').eq('category', category).order('created_at', { ascending: false });
  if (error) {
    console.error('Error fetching products by category:', error.message);
    return [];
  }
  return products;
}

export async function updateProduct(id: string, input: Partial<ProductInput>) {
  if (!id?.trim()) throw new Error('A product ID is required.');
  const data = ProductSchema.partial().parse(input);
  if (Object.keys(data).length === 0) throw new Error('No product changes were provided.');
  const supabase = await requireAdmin();
  const { data: product, error } = await supabase.from('products').update(data).eq('id', id).select().single();
  if (error) throw new Error(error.message);
  invalidateProductViews();
  return product;
}

export async function deleteProduct(id: string) {
  if (!id?.trim()) throw new Error('A product ID is required.');
  const supabase = await requireAdmin();
  const { error } = await supabase.from('products').delete().eq('id', id);
  if (error) throw new Error(error.message);
  invalidateProductViews();
  return { success: true };
}
