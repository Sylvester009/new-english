'use client';

import { useEffect, useState } from 'react';
import { createClient } from '@/lib/supabase/client';

type CurrentUser = { name?: string; email?: string } | null;

export default function useUser() {
  const [currentUser, setCurrentUser] = useState<CurrentUser>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const supabase = createClient();
    let active = true;

    const applyUser = (user: { email?: string; user_metadata?: Record<string, unknown> } | null) => {
      if (!active) return;
      setCurrentUser(user ? {
        email: user.email,
        name: typeof user.user_metadata?.full_name === 'string'
          ? user.user_metadata.full_name
          : 'Guest',
      } : null);
      setLoading(false);
    };

    async function loadUser() {
      try {
        const { data, error } = await supabase.auth.getUser();
        if (error) throw error;
        applyUser(data.user);
      } catch {
        applyUser(null);
      }
    }

    void loadUser();
    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      applyUser(session?.user ?? null);
    });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  return { loading, currentUser };
}
