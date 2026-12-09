import { useEffect, useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function AuthCallbackPage() {
  const { user, loading } = useAuth();
  const [timedOut, setTimedOut] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setTimedOut(true), 10000);
    return () => clearTimeout(timer);
  }, []);

  if (!loading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  if (timedOut && !user) {
    return <Navigate to="/login" replace />;
  }

  return <div className="page-loader" aria-live="polite">Signing you in…</div>;
}
