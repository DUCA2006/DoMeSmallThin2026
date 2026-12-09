import { useEffect, useState } from 'react';
import { supabase } from '../lib/supabase';
import { useAuth } from './useAuth';

export function useProfile() {
  const { user, loading: authLoading } = useAuth();
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const userId = user?.id ?? null;

  useEffect(() => {
    if (authLoading) return;

    if (!userId) {
      setProfile(null);
      setLoading(false);
      return;
    }

    let active = true;
    setLoading(true);

    supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .maybeSingle()
      .then(({ data, error: queryError }) => {
        if (!active) return;
        setError(queryError ?? null);
        setProfile(data ?? null);
        setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [userId, authLoading]);

  return { profile, loading: authLoading || loading, error };
}
