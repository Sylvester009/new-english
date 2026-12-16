import 'server-only';
import { createAdminClient } from './admin';
import { createClient } from './server';

export async function getAllSystemUsers() {
  const supabase = await createClient();
  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user) throw new Error('You must be signed in to view customer accounts.');

  const { data: profile, error: profileError } = await supabase
    .from('profiles').select('role').eq('id', user.id).single();
  if (profileError || profile?.role !== 'admin') {
    throw new Error('You do not have permission to view customer accounts.');
  }

  const supabaseAdmin = await createAdminClient();
  const { data: { users }, error } = await supabaseAdmin.auth.admin.listUsers();

  if (error) {
    console.error('Error fetching system users:', error.message);
    return [];
  }

  const { data: profiles, error: profilesError } = await supabaseAdmin
    .from('profiles')
    .select('id, role');

  if (profilesError) {
    console.error('Error fetching customer roles:', profilesError.message);
  }

  const rolesByUserId = new Map(
    (profiles ?? []).map(profile => [profile.id, profile.role])
  );

  return users.map(user => ({
    ...user,
    role: rolesByUserId.get(user.id) || 'customer',
  }));
}
