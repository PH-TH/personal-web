'use client';
import { Bell, ChevronDown, Calendar, Menu } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { logout } from '@/lib/auth';
import { useState } from 'react';
import ThemeToggle from '@/components/ThemeToggle';
import { useSidebar } from '@/components/SidebarContext';

interface Props { title: string; subtitle?: string }

export default function TopBar({ title, subtitle }: Props) {
  const router = useRouter();
  const [showMenu, setShowMenu] = useState(false);
  const { toggle } = useSidebar();

  function handleLogout() { logout(); router.push('/login'); }

  return (
    <div className="flex items-start justify-between mb-5 gap-3 flex-wrap">
      {/* Left: hamburger (mobile) + title + subtitle */}
      <div className="flex items-start gap-2 min-w-0">
        <button
          onClick={toggle}
          aria-label="Open menu"
          className="mt-0.5 flex h-9 w-9 flex-shrink-0 items-center justify-center rounded-xl border border-purple-100 bg-white text-gray-500 shadow-sm transition hover:border-purple-300 lg:hidden dark:border-white/10 dark:bg-white/5"
        >
          <Menu size={17} />
        </button>
        <div className="min-w-0">
        <h1
          className="text-[22px] font-bold leading-tight tracking-tight text-[#1e1b4b] dark:text-[#eef0fb]"
          style={{ fontFamily: 'var(--font-sans)', letterSpacing: '-0.01em' }}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="text-[12px] text-gray-400 mt-0.5 leading-snug" style={{ fontFamily: 'var(--font-sans)' }}>
            {subtitle}
          </p>
        )}
        </div>
      </div>

      {/* Right: controls */}
      <div className="flex items-center gap-2 flex-shrink-0">
        {/* Date pill */}
        <button className="flex items-center gap-1.5 px-3 py-1.5 bg-white border border-purple-100 rounded-xl text-[12px] text-gray-600 shadow-sm hover:border-purple-300 transition whitespace-nowrap">
          <Calendar size={13} className="text-purple-500" />
          30 พ.ค. 2569
          <ChevronDown size={11} className="text-gray-400" />
        </button>

        {/* Theme toggle */}
        <ThemeToggle />

        {/* Bell */}
        <button className="relative w-8 h-8 flex items-center justify-center bg-white border border-purple-100 rounded-xl shadow-sm hover:border-purple-300 transition dark:border-white/10 dark:bg-white/5">
          <Bell size={14} className="text-gray-500" />
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-purple-500 rounded-full" />
        </button>

        {/* User */}
        <div className="relative">
          <button
            onClick={() => setShowMenu(v => !v)}
            className="flex items-center gap-2 px-2.5 py-1.5 bg-white border border-purple-100 rounded-xl shadow-sm hover:border-purple-300 transition"
          >
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-purple-400 to-purple-600 flex items-center justify-center text-white text-[11px] font-bold flex-shrink-0">
              T
            </div>
            <div className="text-left hidden sm:block">
              <div className="text-[12px] font-semibold text-gray-800 leading-tight">Trader Alpha</div>
              <div className="text-[10px] text-purple-500 leading-tight">Premium</div>
            </div>
            <ChevronDown size={11} className="text-gray-400" />
          </button>

          {showMenu && (
            <div className="absolute right-0 top-11 w-36 bg-white border border-purple-100 rounded-xl shadow-xl z-50 overflow-hidden">
              <button
                onClick={handleLogout}
                className="w-full text-left px-4 py-2.5 text-[12px] text-red-500 hover:bg-red-50 transition font-medium"
              >
                Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
