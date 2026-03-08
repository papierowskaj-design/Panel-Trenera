import React from 'react';
import { ChevronLeft, ChevronRight, Plus, Calendar as CalendarIcon, Clock, User } from 'lucide-react';
import { format, addDays, startOfWeek } from 'date-fns';
import { pl } from 'date-fns/locale';
import { mockSessions } from '../data';

export function Calendar() {
  const today = new Date();
  const startOfCurrentWeek = startOfWeek(today, { weekStartsOn: 1 });
  
  const weekDays = Array.from({ length: 7 }).map((_, i) => addDays(startOfCurrentWeek, i));

  const hours = Array.from({ length: 14 }).map((_, i) => `${i + 8}:00`);

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 h-full flex flex-col">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4 shrink-0">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">Kalendarz</h1>
          <p className="text-zinc-500 mt-1">Zarządzaj swoim grafikiem treningów</p>
        </div>
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 w-full md:w-auto">
          <div className="flex items-center justify-between bg-white rounded-xl border border-zinc-200 shadow-sm overflow-hidden">
            <button className="p-2.5 hover:bg-zinc-50 text-zinc-500 border-r border-zinc-200 transition-colors">
              <ChevronLeft size={20} />
            </button>
            <span className="px-4 py-2.5 font-medium text-zinc-900 flex-1 text-center sm:min-w-[140px]">
              {format(today, 'MMMM yyyy', { locale: pl })}
            </span>
            <button className="p-2.5 hover:bg-zinc-50 text-zinc-500 border-l border-zinc-200 transition-colors">
              <ChevronRight size={20} />
            </button>
          </div>
          <button className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-sm shadow-emerald-500/20">
            <Plus size={20} />
            Nowy Trening
          </button>
        </div>
      </header>

      <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm flex-1 flex flex-col overflow-hidden min-h-[600px] overflow-x-auto">
        <div className="min-w-[800px] flex flex-col h-full">
          {/* Calendar Header */}
          <div className="grid grid-cols-8 border-b border-zinc-200 bg-zinc-50/50 shrink-0">
            <div className="p-4 flex items-center justify-center border-r border-zinc-200 text-zinc-400">
              <Clock size={20} />
            </div>
            {weekDays.map((day, i) => {
              const isToday = format(day, 'yyyy-MM-dd') === format(today, 'yyyy-MM-dd');
              return (
                <div key={i} className={`p-4 text-center border-r last:border-r-0 border-zinc-200 ${isToday ? 'bg-emerald-50/50' : ''}`}>
                  <p className={`text-xs font-semibold uppercase tracking-wider mb-1 ${isToday ? 'text-emerald-600' : 'text-zinc-500'}`}>
                    {format(day, 'EEEE', { locale: pl })}
                  </p>
                  <p className={`text-2xl font-bold ${isToday ? 'text-emerald-600' : 'text-zinc-900'}`}>
                    {format(day, 'd')}
                  </p>
                </div>
              );
            })}
          </div>

          {/* Calendar Body */}
          <div className="flex-1 overflow-y-auto relative">
            <div className="grid grid-cols-8 min-h-full">
              {/* Time Column */}
              <div className="border-r border-zinc-200 bg-zinc-50/30">
                {hours.map((hour, i) => (
                  <div key={i} className="h-20 border-b border-zinc-200 p-2 text-right text-xs font-medium text-zinc-400">
                    {hour}
                  </div>
                ))}
              </div>

              {/* Days Columns */}
              {weekDays.map((day, dayIdx) => (
                <div key={dayIdx} className="border-r last:border-r-0 border-zinc-200 relative">
                  {hours.map((_, i) => (
                    <div key={i} className="h-20 border-b border-zinc-100/50 hover:bg-zinc-50 transition-colors cursor-pointer group">
                      <div className="w-full h-full opacity-0 group-hover:opacity-100 flex items-center justify-center text-emerald-500">
                        <Plus size={20} />
                      </div>
                    </div>
                  ))}

                  {/* Render Sessions for this day */}
                  {mockSessions
                    .filter(s => s.date === format(day, 'yyyy-MM-dd'))
                    .map((session, i) => {
                      const startHour = parseInt(session.startTime.split(':')[0]);
                      const topOffset = (startHour - 8) * 80; // 80px per hour
                      
                      return (
                        <div
                          key={i}
                          className={`absolute left-1 right-1 rounded-xl p-2 border shadow-sm cursor-pointer hover:shadow-md transition-all z-10 ${
                            session.type === 'personal' 
                              ? 'bg-blue-50 border-blue-200 text-blue-900 hover:bg-blue-100' 
                              : 'bg-purple-50 border-purple-200 text-purple-900 hover:bg-purple-100'
                          }`}
                          style={{ top: `${topOffset + 4}px`, height: '72px' }}
                        >
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-xs font-bold">{session.startTime} - {session.endTime}</span>
                            <span className="w-2 h-2 rounded-full bg-current opacity-50"></span>
                          </div>
                          <div className="flex items-center gap-1.5 text-sm font-semibold truncate">
                            <User size={14} className="shrink-0 opacity-70" />
                            {session.clientName}
                          </div>
                        </div>
                      );
                    })}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
