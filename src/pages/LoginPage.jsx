import { useState } from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';

export default function LoginPage() {
  const { user, loading, signInWithGoogle } = useAuth();
  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);

  if (!loading && user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleGoogleSignIn = async () => {
    setError('');
    setSubmitting(true);
    const { error: authError } = await signInWithGoogle();
    if (authError) {
      setError('We could not start Google sign-in. Please try again.');
      setSubmitting(false);
    }
  };

  return (
    <main className="auth-page section">
      <div className="container auth-card-wrap">
        <div className="card glass auth-card">
          <span className="pill">Welcome back</span>
          <h1>Sign in to doMeSmallThing</h1>
          <p className="section__lead">
            Continue with your Google account. No passwords and no verification codes.
          </p>
          <button
            type="button"
            className="btn btn--primary btn--lg auth-button"
            onClick={handleGoogleSignIn}
            disabled={submitting}
          >
            {submitting ? 'Redirecting…' : 'Continue with Google'}
          </button>
          {error && <p className="auth-error" role="alert">{error}</p>}
        </div>
      </div>
    </main>
  );
}
