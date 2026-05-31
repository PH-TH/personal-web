'use client';
import { useContext, useMemo, useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { SidebarContext } from './SidebarContext';
import {
  Home, TrendingUp, Briefcase, Heart, BookOpen, BarChart3,
  Wallet, Smile, Settings, ChevronLeft,
} from 'lucide-react';

const MENU_ITEMS = [
  { label: 'Dashboard', href: '/dashboard', icon: Home },
  { label: 'Investments', href: '/dashboard/investments', icon: TrendingUp },
  { label: 'Work', href: '/dashboard/work', icon: Briefcase },
  { label: 'Health & Habits', href: '/dashboard/health', icon: Heart },
  { label: 'Learning', href: '/dashboard/learning', icon: BookOpen },
  { label: 'Trading', href: '/dashboard/trading', icon: BarChart3 },
  { label: 'Money', href: '/dashboard/money', icon: Wallet },
  { label: 'Mood & Journal', href: '/dashboard/mood', icon: Smile },
];

const BOTTOM_ITEMS = [
  { label: 'Settings', href: '/dashboard/settings', icon: Settings },
];

export default function Sidebar() {
  const pathname = usePathname();
  const { collapsed, setCollapsed } = useContext(SidebarContext);
  const [activeRoute, setActiveRoute] = useState('/dashboard');

  // Update active route whenever pathname changes
  useEffect(() => {
    setActiveRoute(pathname);
  }, [pathname]);

  const isItemActive = (href: string) => {
    if (href === '/dashboard') {
      return activeRoute === '/dashboard';
    }
    return activeRoute.startsWith(href);
  };

  const sparkles = useMemo(() => [
    { top: '8%', left: '12%', s: 2 },
    { top: '22%', left: '88%', s: 1.5 },
    { top: '38%', left: '6%', s: 1.8 },
    { top: '55%', left: '85%', s: 1.2 },
    { top: '72%', left: '10%', s: 1.6 },
    { top: '88%', left: '82%', s: 1.4 },
  ], []);

  return (
    <aside className={[
      'fixed left-0 top-0 h-screen bg-white border-r border-purple-100 z-40',
      'flex flex-col transition-all duration-300',
      collapsed ? 'w-20' : 'w-[200px]',
      'lg:w-[200px]',
      'hidden lg:flex',
    ].join(' ')}>

      {/* Sparkles - no animation to prevent lag */}
      {sparkles.map((sp, i) => (
        <div key={i} className="absolute pointer-events-none opacity-40"
          style={{
            top: sp.top, left: sp.left, width: sp.s, height: sp.s,
            background: 'rgba(168, 139, 250, 0.5)', borderRadius: '1px',
            transform: 'rotate(45deg)',
          }} />
      ))}

      {/* Header */}
      <div className="flex items-center justify-between p-4 relative z-10 border-b border-purple-100">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg flex items-center justify-center"
            style={{ background: 'linear-gradient(135deg, #7c5cbf, #a78bfa)' }}>
            <span className="text-white text-sm font-bold">AT</span>
          </div>
          {!collapsed && (
            <span className="text-sm font-bold text-gray-900">Alpha</span>
          )}
        </div>
        <button
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 hover:bg-purple-50 rounded-lg transition-colors duration-200"
          aria-label="Toggle sidebar">
          <ChevronLeft size={16} className="text-gray-400" />
        </button>
      </div>

      {/* Main navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-1 relative z-10">
        {MENU_ITEMS.map(item => {
          const Icon = item.icon;
          const isActive = isItemActive(item.href);
          return (
            <Link key={item.href} href={item.href}>
              <div className={[
                'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 cursor-pointer',
                isActive
                  ? 'bg-purple-200/60 text-purple-900 font-semibold shadow-sm'
                  : 'text-gray-600 hover:bg-purple-50/50',
              ].join(' ')}>
                <Icon size={20} className="flex-shrink-0" />
                {!collapsed && (
                  <span className="text-sm truncate">{item.label}</span>
                )}
              </div>
            </Link>
          );
        })}
      </nav>

      {/* Bottom navigation */}
      <nav className="px-2 py-4 border-t border-purple-100 space-y-1 relative z-10">
        {BOTTOM_ITEMS.map(item => {
          const Icon = item.icon;
          const isActive = isItemActive(item.href);
          return (
            <Link key={item.href} href={item.href}>
              <div className={[
                'flex items-center gap-3 px-3 py-2.5 rounded-xl transition-all duration-150 cursor-pointer',
                isActive
                  ? 'bg-purple-200/60 text-purple-900 font-semibold shadow-sm'
                  : 'text-gray-600 hover:bg-purple-50/50',
              ].join(' ')}>
                <Icon size={20} className="flex-shrink-0" />
                {!collapsed && (
                  <span className="text-sm truncate">{item.label}</span>
                )}
              </div>
            </Link>
          );
        })}
      </nav>
    </aside>
  );
}
