import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';

const items = [
  // { label: 'Home', path: '/home' },
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Cash & Cash Equivalents', path: '/cash' },
  { label: 'Equity', path: '/equity' },
  { label: 'Fixed Income', path: '/fixed-income' },
  { label: 'Mutual Funds', path: '/mutual-funds' },
  { label: 'Alternatives', path: '/alternatives' },
  { label: 'Holdings', path: '/holdings' },
  { label: 'Transactions', path: '/transactions' },
  { divider: true },
  { label: 'Intelligence Centre', path: '/intelligence' },
  { label: 'Admin', path: '/admin' },
  { label: 'Notification Centre', path: '/notifications', badge: '10' },
  { label: 'IPS', path: '/ips' },
  { label: 'Vault', path: '/vault' },
  { label: 'Portfolio Map', path: '/portfolio-map' },
  { label: 'Private Wealth', path: '/private-wealth' },
  { label: 'Orders', path: '/orders', chip: 'Upcoming' },
  { label: 'Help Center', path: '/help', chip: 'Upcoming' },
  { label: 'Settings', path: '/settings' },
];

export function Sidebar() {
  const navigate = useNavigate();
  const location = useLocation();

  return (
    <aside className="hidden lg:flex flex-col bg-sidebar border-r border-outline/60 sticky top-0 h-screen w-60">
      {/* Logo */}
      <div className="px-4 h-14 flex items-center gap-2 border-b border-outline/60">
        <div className="flex items-center gap-2">
          <div className="h-6 w-6 rounded bg-accent" />
          <span className="font-semibold">OptimizeAlpha</span>
        </div>
      </div>

      {/* Search + Ask */}
      <div className="p-3">
        <div className="relative">
          <input
            className="w-full rounded-lg bg-neutral-900/70 border border-outline/70 pl-9 pr-20 py-2 text-sm placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-purple-700/50"
            placeholder="Search"
          />
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500 pointer-events-none">🔍</span>
          <button
            className="absolute right-1 top-1/2 -translate-y-1/2 text-xs bg-accent/20 text-purple-300 border border-accent/40 px-2 py-1 rounded-md hover:opacity-90"
          >
            Ask
          </button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="px-2 overflow-auto pb-3 flex-1">
        {items.map((item, idx) => {
          if (item.divider) return <div key={`d-${idx}`} className="my-2 border-t border-outline/60" />;

          const isActive = location.pathname === item.path;

          return (
            <button
              key={item.label}
              onClick={() => navigate(item.path)}
              className={`w-full flex items-center gap-3 text-left px-3 py-2 rounded-md text-sm hover:bg-neutral-900/40 ${
                isActive ? 'bg-neutral-900/70 text-white' : 'text-neutral-300'
              }`}
            >
              <span className="flex-1 truncate">{item.label}</span>
              {item.badge && (
                <span className="text-[10px] rounded px-1.5 py-0.5 bg-neutral-800 text-neutral-300 border border-outline/60">
                  {item.badge}
                </span>
              )}
              {item.chip && (
                <span className="text-[10px] rounded-full px-2 py-0.5 bg-neutral-800 text-neutral-400 border border-outline/60">
                  {item.chip}
                </span>
              )}
              {isActive && <span className="ml-2 h-5 w-1 rounded bg-accent" />}
            </button>
          );
        })}
      </nav>
    </aside>
  );
}
