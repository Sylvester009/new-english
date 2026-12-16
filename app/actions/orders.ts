'use server';

import { createClient } from '@/lib/supabase/server';

// Admin-only order reads are authorized here, not only in the route proxy.
export async function getOrdersForAdmin() {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();

  if (authError || !user) {
    throw new Error('You must be signed in to view orders.');
  }

  const { data: profile, error: profileError } = await supabase
    .from('profiles')
    .select('role')
    .eq('id', user.id)
    .single();

  if (profileError || profile?.role !== 'admin') {
    throw new Error('You do not have permission to view orders.');
  }

  const { data: orders, error } = await supabase
    .from('orders')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) throw new Error(error.message);
  return orders;
}

// Order creation is intentionally disabled until a verified payment
// provider is integrated. Client-generated payment references are not trusted.
export async function saveTransactionToSupabase() {
  return {
    success: false,
    error: 'Order creation is disabled until server-side payment verification is integrated.',
  };
}
