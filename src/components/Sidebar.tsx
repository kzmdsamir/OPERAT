'use client';

import { usePathname, useRouter } from 'next/navigation';
import { 
  LayoutDashboard, 
  Calendar, 
  TrendingUp, 
  Settings, 
  LogOut, 
  BookOpen, 
  Target,
  Search,
  ChevronRight
} from 'lucide-react';
import { createClient } from '@/lib/supabase/client';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Home', icon: LayoutDashboard, href: '/' },
  { id: 'blueprint', label: 'Blueprint', icon: Calendar, href: '/blueprint' },
  { id: 'investment', label: 'Investment', icon: TrendingUp, href: '/investment' },
  { id: 'analytics', label: 'Analytics', icon: Target, href: '/analytics' },
  { id: 'settings', label: 'Settings', icon: Settings, href: '/settings' },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const supabase = createClient();

  const handleSignOut = async () => {
    await supabase.auth.signOut();
    router.push('/login');
  };

  return (
    <aside className="fixed left-0 top-0 bottom-0 w-[240px] bg-[rgba(17,24,39,0.85)] backdrop-blur-3xl border-r border-[rgba(230,237,243,0.06)] flex flex-col z-[100] transition-all hidden lg:flex">
      {/* Brand */}
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 bg-gradient-to-br from-[#4f8fff] to-[#00E5FF] rounded-lg flex items-center justify-center shadow-[0_0_15px_rgba(79,143,255,0.3)]">
          <BookOpen className="w-4.5 h-4.5 text-[#0B0F1A]" strokeWidth={2.5} />
        </div>
        <span className="text-[15pt] font-black tracking-tighter text-[#E6EDF3]">
          OPERAT
        </span>
      </div>

      {/* Nav */}
      <nav className="flex-1 px-4 py-4 space-y-1.5 overflow-y-auto no-scrollbar">
        {NAV_ITEMS.map((item) => {
          const isActive = pathname === item.href;
          return (
            <button
              key={item.id}
              onClick={() => router.push(item.href)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all group ${
                isActive 
                  ? 'bg-[rgba(79,143,255,0.12)] text-[#4f8fff]' 
                  : 'text-[rgba(230,237,243,0.4)] hover:text-white hover:bg-[rgba(255,255,255,0.04)]'
              }`}
            >
              <item.icon className={`w-5 h-5 ${isActive ? 'text-[#4f8fff]' : 'group-hover:text-white'}`} strokeWidth={isActive ? 2.5 : 2} />
              <span className={`text-[9.5pt] font-semibold flex-1 text-left ${isActive ? 'translate-x-0.5' : ''} transition-transform`}>
                {item.label}
              </span>
              {isActive && <ChevronRight className="w-3.5 h-3.5 opacity-60" />}
            </button>
          );
        })}
      </nav>

      {/* Footer / User */}
      <div className="p-4 border-t border-[rgba(230,237,243,0.06)]">
        <button
          onClick={handleSignOut}
          className="w-full flex items-center gap-3 px-4 py-3 text-[rgba(230,237,243,0.4)] hover:text-rose-400 hover:bg-[rgba(239,68,68,0.06)] rounded-xl transition-all group"
        >
          <LogOut className="w-5 h-5 group-hover:text-rose-400" strokeWidth={2} />
          <span className="text-[9.5pt] font-semibold">Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
