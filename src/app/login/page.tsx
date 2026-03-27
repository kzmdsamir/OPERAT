'use client';

import { useState, useEffect } from 'react';
import { createClient } from '@/lib/supabase/client';
import { useRouter } from 'next/navigation';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isSignUp, setIsSignUp] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const router = useRouter();
  const supabase = createClient();

  useEffect(() => {
    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session) router.push('/');
    });
  }, [router, supabase]);

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');

    try {
      if (isSignUp) {
        const { data, error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
        if (data.user) {
          await fetch('/api/auth/seed', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user_id: data.user.id }),
          });
        }
      } else {
        const { data: signInData, error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        // Auto-seed for existing users (ON CONFLICT DO NOTHING makes this safe)
        if (signInData.user) {
          fetch('/api/auth/seed', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ user_id: signInData.user.id }),
          }).catch(() => {}); // Non-blocking — don't delay redirect
        }
      }
      router.push('/');
      router.refresh();
    } catch (err: unknown) {
      setError(err instanceof Error ? err.message : 'Authentication failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center relative z-10">
      <div className="w-full max-w-md mx-4">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-black tracking-tight">
            <span className="bg-gradient-to-r from-white to-cyan-400 bg-clip-text text-transparent">
              OPERAT
            </span>
          </h1>
          <p className="text-xs text-[rgba(230,237,243,0.35)] mt-1 tracking-widest uppercase">
            Strategic Executive Dashboard
          </p>
        </div>

        <div className="bg-[rgba(17,24,39,0.7)] border border-[rgba(230,237,243,0.07)] rounded-xl p-8">
          <h2 className="text-lg font-bold mb-1">{isSignUp ? 'Create Account' : 'Sign In'}</h2>
          <p className="text-xs text-[rgba(230,237,243,0.35)] mb-6">
            {isSignUp ? 'Start tracking your strategic execution' : 'Welcome back, founder'}
          </p>

          {error && (
            <div className="bg-[rgba(239,68,68,0.1)] border border-[rgba(239,68,68,0.2)] rounded-lg p-3 mb-4 text-sm text-red-400">
              {error}
            </div>
          )}

          <form onSubmit={handleAuth} className="space-y-4">
            <div>
              <label className="block text-[10px] font-semibold text-[rgba(230,237,243,0.45)] uppercase tracking-wider mb-1.5">
                Email
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="w-full bg-[rgba(11,15,26,0.8)] border border-[rgba(230,237,243,0.1)] rounded-lg px-4 py-2.5 text-sm text-[#E6EDF3] outline-none focus:border-[rgba(0,229,255,0.4)] transition-colors font-mono"
                placeholder="kazisamir@email.com"
              />
            </div>
            <div>
              <label className="block text-[10px] font-semibold text-[rgba(230,237,243,0.45)] uppercase tracking-wider mb-1.5">
                Password
              </label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
                minLength={6}
                className="w-full bg-[rgba(11,15,26,0.8)] border border-[rgba(230,237,243,0.1)] rounded-lg px-4 py-2.5 text-sm text-[#E6EDF3] outline-none focus:border-[rgba(0,229,255,0.4)] transition-colors font-mono"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#00E5FF] to-[#0891B2] text-[#0B0F1A] font-bold text-sm py-2.5 rounded-lg hover:opacity-90 transition-all disabled:opacity-50 tracking-wide"
            >
              {loading ? 'Processing...' : isSignUp ? 'Create Account' : 'Sign In'}
            </button>
          </form>

          <button
            onClick={() => { setIsSignUp(!isSignUp); setError(''); }}
            className="w-full mt-4 text-xs text-[rgba(230,237,243,0.4)] hover:text-[rgba(0,229,255,0.7)] transition-colors"
          >
            {isSignUp ? 'Already have an account? Sign in' : "Don't have an account? Sign up"}
          </button>
        </div>
      </div>
    </div>
  );
}
