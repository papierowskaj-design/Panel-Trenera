import React from 'react';
import { LayoutDashboard, Users, Dumbbell, Calendar, Settings, LogOut, Wallet, UserCircle } from 'lucide-react';

type SidebarProps = {
  activeTab: string;
  setActiveTab: (tab: string) => void;
};

export function Sidebar({ activeTab, setActiveTab }: SidebarProps) {
  const navItems = [
    { id: 'dashboard', label: 'Pulpit', icon: LayoutDashboard },
    { id: 'clients', label: 'Klienci', icon: Users },
    { id: 'workouts', label: 'Treningi', icon: Dumbbell },
    { id: 'calendar', label: 'Kalendarz', icon: Calendar },
    { id: 'finance', label: 'Finanse', icon: Wallet },
  ];

  const clientItems = [
    { id: 'client-panel', label: 'Widok Klienta', icon: UserCircle },
  ];

  return (
    <aside className="w-64 bg-zinc-950 text-zinc-300 flex flex-col h-screen border-r border-zinc-800">
      <div className="p-6 flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-zinc-950 font-bold text-xl">
          R
        </div>
        <span className="text-xl font-semibold text-white tracking-tight">Rezult</span>
      </div>

      <nav className="flex-1 px-4 space-y-1 mt-4">
        <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mb-2 px-3">Panel Trenera</div>
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                isActive
                  ? 'bg-emerald-500/10 text-emerald-400 font-medium'
                  : 'hover:bg-zinc-900 hover:text-white'
              }`}
            >
              <Icon size={20} className={isActive ? 'text-emerald-400' : 'text-zinc-500'} />
              {item.label}
            </button>
          );
        })}

        <div className="text-xs font-semibold text-zinc-500 uppercase tracking-wider mt-8 mb-2 px-3">Podgląd</div>
        {clientItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
                isActive
                  ? 'bg-blue-500/10 text-blue-400 font-medium'
                  : 'hover:bg-zinc-900 hover:text-white'
              }`}
            >
              <Icon size={20} className={isActive ? 'text-blue-400' : 'text-zinc-500'} />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-zinc-800 space-y-1">
        <button 
          onClick={() => setActiveTab('settings')}
          className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-colors ${
            activeTab === 'settings'
              ? 'bg-emerald-500/10 text-emerald-400 font-medium'
              : 'text-zinc-400 hover:bg-zinc-900 hover:text-white'
          }`}
        >
          <Settings size={20} className={activeTab === 'settings' ? 'text-emerald-400' : 'text-zinc-500'} />
          Ustawienia
        </button>
        <button className="w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-zinc-400 hover:bg-zinc-900 hover:text-white transition-colors">
          <LogOut size={20} />
          Wyloguj
        </button>
      </div>
    </aside>
  );
}
