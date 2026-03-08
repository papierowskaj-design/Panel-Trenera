import React from 'react';
import { Users, TrendingUp, Calendar as CalendarIcon, Activity } from 'lucide-react';
import { mockClients, mockSessions, products } from '../data';

export function Dashboard() {
  const activeClients = mockClients.filter(c => c.status === 'active').length;
  const todaySessions = mockSessions.filter(s => s.date === new Date().toISOString().split('T')[0]);
  const totalRevenue = products.reduce((sum, p) => sum + p.price * p.sold, 0);
  
  const stats = [
    { label: 'Aktywni Klienci', value: activeClients, icon: Users, color: 'text-blue-500', bg: 'bg-blue-500/10' },
    { label: 'Dzisiejsze Treningi', value: todaySessions.length, icon: CalendarIcon, color: 'text-emerald-500', bg: 'bg-emerald-500/10' },
    { label: 'Przychód (Miesiąc)', value: `${totalRevenue} zł`, icon: TrendingUp, color: 'text-purple-500', bg: 'bg-purple-500/10' },
    { label: 'Zrealizowane Cele', value: '12', icon: Activity, color: 'text-orange-500', bg: 'bg-orange-500/10' },
  ];

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8">
      <header>
        <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">Dzień dobry, Trenerze!</h1>
        <p className="text-zinc-500 mt-1">Oto podsumowanie Twojej dzisiejszej pracy.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex items-center gap-4">
            <div className={`p-4 rounded-xl ${stat.bg} ${stat.color}`}>
              <stat.icon size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-500">{stat.label}</p>
              <p className="text-2xl font-bold text-zinc-900">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-zinc-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-zinc-900">Dzisiejszy Grafik</h2>
            <button className="text-sm font-medium text-emerald-600 hover:text-emerald-700">Zobacz cały kalendarz</button>
          </div>
          <div className="space-y-4">
            {todaySessions.length > 0 ? (
              todaySessions.sort((a, b) => a.startTime.localeCompare(b.startTime)).map(session => (
                <div key={session.id} className="flex items-center gap-4 p-4 rounded-xl border border-zinc-100 hover:border-emerald-200 hover:bg-emerald-50/50 transition-colors">
                  <div className="flex flex-col items-center justify-center w-16 h-16 rounded-lg bg-zinc-50 border border-zinc-100 text-zinc-900 font-bold">
                    <span>{session.startTime}</span>
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-zinc-900">{session.clientName}</h3>
                    <p className="text-sm text-zinc-500 capitalize">{session.type === 'personal' ? 'Trening Personalny' : 'Konsultacja'}</p>
                  </div>
                  <div className="px-3 py-1 rounded-full text-xs font-medium bg-blue-50 text-blue-600">
                    {session.status === 'scheduled' ? 'Zaplanowano' : 'Zakończono'}
                  </div>
                </div>
              ))
            ) : (
              <p className="text-zinc-500 text-center py-8">Brak zaplanowanych treningów na dziś.</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6">
          <h2 className="text-xl font-bold text-zinc-900 mb-6">Ostatnia Aktywność</h2>
          <div className="space-y-6 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-200 before:to-transparent">
            {/* Timeline items */}
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-emerald-100 text-emerald-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <Activity size={18} />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-zinc-100 bg-white shadow-sm">
                <div className="flex items-center justify-between space-x-2 mb-1">
                  <div className="font-bold text-zinc-900 text-sm">Nowy klient</div>
                  <time className="font-mono text-xs text-zinc-500">10:30</time>
                </div>
                <div className="text-zinc-500 text-sm">Anna Nowak dołączyła do Rezult.</div>
              </div>
            </div>
            
            <div className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active">
              <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white bg-blue-100 text-blue-600 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                <CalendarIcon size={18} />
              </div>
              <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-4 rounded-xl border border-zinc-100 bg-white shadow-sm">
                <div className="flex items-center justify-between space-x-2 mb-1">
                  <div className="font-bold text-zinc-900 text-sm">Trening zakończony</div>
                  <time className="font-mono text-xs text-zinc-500">Wczoraj</time>
                </div>
                <div className="text-zinc-500 text-sm">Jan Kowalski - FBW.</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
