import React, { useState } from 'react';
import { Plus, Search, Dumbbell, Clock, Activity, MoreHorizontal } from 'lucide-react';
import { mockWorkoutPlans } from '../data';
import { CreateWorkoutPlan } from './CreateWorkoutPlan';
import { WorkoutPlan } from '../types';

export function Workouts() {
  const [isCreating, setIsCreating] = useState(false);
  const [plans, setPlans] = useState<WorkoutPlan[]>(mockWorkoutPlans);

  if (isCreating) {
    return (
      <CreateWorkoutPlan 
        onCancel={() => setIsCreating(false)} 
        onSave={(newPlan) => {
          setPlans([...plans, newPlan]);
          setIsCreating(false);
        }} 
      />
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">Plany Treningowe</h1>
          <p className="text-zinc-500 mt-1">Zarządzaj swoimi szablonami treningowymi</p>
        </div>
        <button 
          onClick={() => setIsCreating(true)}
          className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-sm shadow-emerald-500/20 w-full md:w-auto"
        >
          <Plus size={20} />
          Nowy Plan
        </button>
      </header>

      <div className="flex flex-col md:flex-row md:items-center gap-4 mb-6">
        <div className="relative flex-1 w-full max-w-md">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
          <input
            type="text"
            placeholder="Szukaj planu..."
            className="w-full pl-10 pr-4 py-2.5 bg-white border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all shadow-sm"
          />
        </div>
        <div className="flex items-center gap-2 text-sm font-medium text-zinc-600 overflow-x-auto pb-2 md:pb-0 w-full md:w-auto">
          <span className="px-3 py-1 bg-white border border-zinc-200 rounded-lg cursor-pointer hover:bg-zinc-50 shadow-sm whitespace-nowrap">Początkujący</span>
          <span className="px-3 py-1 bg-white border border-zinc-200 rounded-lg cursor-pointer hover:bg-zinc-50 shadow-sm whitespace-nowrap">Zaawansowany</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {plans.map((plan) => (
          <div key={plan.id} className="bg-white rounded-2xl border border-zinc-100 shadow-sm hover:shadow-md hover:border-emerald-200 transition-all group flex flex-col">
            <div className="p-6 flex-1">
              <div className="flex items-start justify-between mb-4">
                <div className={`p-3 rounded-xl ${
                  plan.level === 'beginner' ? 'bg-blue-50 text-blue-600' :
                  plan.level === 'intermediate' ? 'bg-orange-50 text-orange-600' :
                  'bg-red-50 text-red-600'
                }`}>
                  <Dumbbell size={24} />
                </div>
                <button className="text-zinc-400 hover:text-zinc-900 p-1 rounded-lg hover:bg-zinc-100 transition-colors opacity-0 group-hover:opacity-100">
                  <MoreHorizontal size={20} />
                </button>
              </div>
              
              <h3 className="text-lg font-bold text-zinc-900 mb-2">{plan.name}</h3>
              <p className="text-sm text-zinc-500 line-clamp-2 mb-6">{plan.description}</p>
              
              <div className="flex items-center gap-4 text-sm text-zinc-600">
                <div className="flex items-center gap-1.5 bg-zinc-50 px-2.5 py-1 rounded-md border border-zinc-100">
                  <Clock size={16} className="text-zinc-400" />
                  <span className="font-medium">{plan.durationMinutes} min</span>
                </div>
                <div className="flex items-center gap-1.5 bg-zinc-50 px-2.5 py-1 rounded-md border border-zinc-100">
                  <Activity size={16} className="text-zinc-400" />
                  <span className="font-medium">{plan.exercisesCount} ćwiczeń</span>
                </div>
              </div>
            </div>
            
            <div className="px-6 py-4 border-t border-zinc-100 bg-zinc-50/50 rounded-b-2xl flex items-center justify-between">
              <span className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
                Poziom: {
                  plan.level === 'beginner' ? 'Początkujący' :
                  plan.level === 'intermediate' ? 'Średniozaawansowany' :
                  'Zaawansowany'
                }
              </span>
              <button className="text-sm font-medium text-emerald-600 hover:text-emerald-700">Edytuj</button>
            </div>
          </div>
        ))}

        <div 
          onClick={() => setIsCreating(true)}
          className="bg-zinc-50 rounded-2xl border-2 border-dashed border-zinc-200 flex flex-col items-center justify-center p-8 text-center hover:bg-zinc-100 hover:border-emerald-300 transition-colors cursor-pointer group min-h-[300px]"
        >
          <div className="w-16 h-16 rounded-full bg-white border border-zinc-200 flex items-center justify-center text-zinc-400 group-hover:text-emerald-500 group-hover:border-emerald-200 group-hover:scale-110 transition-all mb-4 shadow-sm">
            <Plus size={32} />
          </div>
          <h3 className="text-lg font-bold text-zinc-900 mb-1">Stwórz nowy plan</h3>
          <p className="text-sm text-zinc-500 max-w-[200px]">Dodaj własny szablon treningowy do swojej biblioteki</p>
        </div>
      </div>
    </div>
  );
}
