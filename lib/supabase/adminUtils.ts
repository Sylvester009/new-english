import 'server-only';
import { createAdminClient } from './admin';

export async function getAllSystemUsers() {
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
