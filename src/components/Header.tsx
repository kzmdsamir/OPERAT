'use client';

import { useRouter } from 'next/navigation';
import { createClient } from '@/lib/supabase/client';

interface HeaderProps {
  title: string;
  subtitle: string;
  showBack?: boolean;
  streak?: number;
}

export function Header({ title, subtitle, showBack, streak }: HeaderProps) {
  const router = useRouter();
  const supabase = createClient();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  return (
    <header className="sticky top-0 z-50 bg-[rgba(11,15,26,0.95)] backdrop-blur-xl border-b border-[rgba(230,237,243,0.07)] py-3 px-4 sm:px-6 mb-6 sm:mb-8">
      <div className="max-w-[1400px] mx-auto">
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 sm:gap-6">
          <div className="flex items-center gap-3 w-full sm:w-auto">
            {showBack && (
              <button 
                onClick={() => router.push('/')} 
                className="p-1.5 -ml-1 text-[rgba(230,237,243,0.4)] hover:text-cyan-400 transition-colors"
                aria-label="Back"
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="w-5 h-5">
                  <path d="M19 12H5M12 19l-7-7 7-7" />
                </svg>
              </button>
            )}
            <div>
              <div className="text-[14pt] sm:text-[16pt] font-black bg-gradient-to-r from-white to-cyan-400 bg-clip-text text-transparent leading-none">
                {title}
              </div>
              <div className="text-[7pt] sm:text-[7.5pt] text-[rgba(230,237,243,0.35)] tracking-[0.15em] uppercase mt-1">
                {subtitle}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between sm:justify-end gap-3 w-full sm:w-auto mt-1 sm:mt-0">
            <div className="hidden md:block font-mono text-[8.5pt] text-[rgba(230,237,243,0.35)] mr-2">
              {new Date().toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' })}
            </div>
            
            {streak !== undefined && (
              <div className="flex items-center gap-1.5 bg-[rgba(245,158,11,0.08)] border border-[rgba(245,158,11,0.2)] rounded-full px-2.5 sm:px-3 py-1 text-[8.5pt] sm:text-[9pt] font-bold text-amber-400">
                <span role="img" aria-label="fire">{'\uD83D\uDD25'}</span> <span>{streak}</span> <span className="hidden xs:inline">day streak</span>
              </div>
            )}

            <div className="flex items-center gap-2">
              {showBack ? (
                /* Already in planner, show dashboard button if not already back */
                null 
              ) : (
                <button
                  onClick={() => router.push('/planner')}
                  className="text-[8.5pt] text-cyan-400 bg-[rgba(0,229,255,0.08)] border border-[rgba(0,229,255,0.2)] rounded-md px-3 py-1.5 hover:bg-[rgba(0,229,255,0.15)] transition-all"
                >
                  Planner
                </button>
              )}
              <button
                onClick={handleSignOut}
                className="text-[8.5pt] text-[rgba(230,237,243,0.4)] hover:text-white hover:bg-[rgba(255,255,255,0.05)] border border-[rgba(230,237,243,0.06)] rounded-md px-3 py-1.5 transition-all"
              >
                Sign Out
              </button>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
