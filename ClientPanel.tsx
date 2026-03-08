import React, { useState } from 'react';
import { Package, Dumbbell, Utensils, TrendingDown, Camera, Calendar, CheckCircle2, Droplets, Flame, Lightbulb, RefreshCw } from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const dietFacts = [
  "Białko termogeniczne: Twój organizm zużywa nawet 20-30% kalorii pochodzących z białka na samo jego trawienie. Dlatego dieta wysokobiałkowa sprzyja redukcji!",
  "Nawodnienie a siła: Spadek nawodnienia organizmu o zaledwie 2% może obniżyć Twoją wydolność treningową nawet o 20%.",
  "Sen to podstawa: Zbyt krótki sen (poniżej 6 godzin) zwiększa poziom greliny (hormonu głodu) i obniża poziom leptyny (hormonu sytości), co utrudnia trzymanie diety.",
  "Błonnik: Spożycie odpowiedniej ilości błonnika (25-30g dziennie) nie tylko wspiera jelita, ale też stabilizuje poziom cukru we krwi, zapobiegając napadom głodu.",
  "Zimna woda: Wypicie 500 ml zimnej wody może tymczasowo przyspieszyć metabolizm o około 24-30% na kolejne 60 minut."
];

export function ClientPanel() {
  const [factIndex, setFactIndex] = useState(0);

  // Mock data for the client view
  const weightProgress = [
    { date: '01.09', waga: 92 },
    { date: '15.09', waga: 90.5 },
    { date: '01.10', waga: 89 },
    { date: '15.10', waga: 87.5 },
    { date: '01.11', waga: 85.5 },
  ];

  const nextFact = () => {
    setFactIndex((prev) => (prev + 1) % dietFacts.length);
  };

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">Cześć, Jan! 👋</h1>
          <p className="text-zinc-500 mt-1">Oto Twoje podsumowanie i postępy w metamorfozie.</p>
        </div>
        <div className="flex items-center gap-3 bg-white px-4 py-2 rounded-xl border border-zinc-200 shadow-sm">
          <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold">
            JK
          </div>
          <div>
            <p className="text-sm font-semibold text-zinc-900">Jan Kowalski</p>
            <p className="text-xs text-zinc-500">Cel: Redukcja wagi</p>
          </div>
        </div>
      </header>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Package Card */}
        <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-blue-50 text-blue-600">
              <Package size={20} />
            </div>
            <h2 className="font-bold text-zinc-900">Twój Pakiet</h2>
          </div>
          <div className="flex-1">
            <p className="text-lg font-semibold text-zinc-900 mb-1">Pakiet 8 treningów</p>
            <p className="text-sm text-zinc-500 mb-4">Ważny do: 30.11.2023</p>
            
            <div className="space-y-2">
              <div className="flex justify-between text-sm font-medium">
                <span className="text-zinc-700">Wykorzystano: 5/8</span>
                <span className="text-blue-600">62%</span>
              </div>
              <div className="h-2.5 w-full bg-zinc-100 rounded-full overflow-hidden">
                <div className="h-full bg-blue-500 rounded-full" style={{ width: '62%' }}></div>
              </div>
            </div>
          </div>
        </div>

        {/* Workout Plan Card */}
        <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-emerald-50 text-emerald-600">
              <Dumbbell size={20} />
            </div>
            <h2 className="font-bold text-zinc-900">Plan Treningowy</h2>
          </div>
          <div className="flex-1 flex flex-col">
            <p className="text-lg font-semibold text-zinc-900 mb-1">FBW dla początkujących</p>
            <p className="text-sm text-zinc-500 mb-4">3 dni w tygodniu • 60 min</p>
            
            <div className="mt-auto">
              <button className="w-full py-2.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 font-medium rounded-xl transition-colors text-sm">
                Otwórz plan treningowy
              </button>
            </div>
          </div>
        </div>

        {/* Diet Card */}
        <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex flex-col">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2.5 rounded-xl bg-orange-50 text-orange-600">
              <Utensils size={20} />
            </div>
            <h2 className="font-bold text-zinc-900">Dieta i Makro</h2>
          </div>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-4">
              <Flame size={20} className="text-orange-500" />
              <span className="text-2xl font-bold text-zinc-900">2400 <span className="text-sm font-medium text-zinc-500">kcal</span></span>
            </div>
            
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-zinc-50 p-2 rounded-lg border border-zinc-100">
                <p className="text-xs text-zinc-500 mb-1">Białko</p>
                <p className="font-semibold text-zinc-900">160g</p>
              </div>
              <div className="bg-zinc-50 p-2 rounded-lg border border-zinc-100">
                <p className="text-xs text-zinc-500 mb-1">Węgle</p>
                <p className="font-semibold text-zinc-900">250g</p>
              </div>
              <div className="bg-zinc-50 p-2 rounded-lg border border-zinc-100">
                <p className="text-xs text-zinc-500 mb-1">Tłuszcze</p>
                <p className="font-semibold text-zinc-900">80g</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Metamorphosis Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Weight Progress Chart */}
        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-purple-50 text-purple-600">
                <TrendingDown size={20} />
              </div>
              <h2 className="text-xl font-bold text-zinc-900">Postęp Wagi</h2>
            </div>
            <div className="text-right">
              <p className="text-sm text-zinc-500">Aktualna waga</p>
              <p className="text-xl font-bold text-emerald-600">85.5 kg</p>
            </div>
          </div>
          
          <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={weightProgress} margin={{ top: 5, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e7" />
                <XAxis dataKey="date" axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} />
                <YAxis domain={['dataMin - 2', 'dataMax + 2']} axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} />
                <Tooltip 
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e4e4e7', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Line 
                  type="monotone" 
                  dataKey="waga" 
                  stroke="#10b981" 
                  strokeWidth={3}
                  dot={{ fill: '#10b981', strokeWidth: 2, r: 4 }}
                  activeDot={{ r: 6, strokeWidth: 0 }}
                  name="Waga (kg)"
                />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Photos, Tips & Facts */}
        <div className="space-y-6">
          {/* Photos */}
          <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <div className="p-2.5 rounded-xl bg-zinc-100 text-zinc-600">
                  <Camera size={20} />
                </div>
                <h2 className="text-xl font-bold text-zinc-900">Zdjęcia sylwetki</h2>
              </div>
              <button className="text-sm font-medium text-emerald-600 hover:text-emerald-700">Dodaj nowe</button>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="aspect-[3/4] rounded-xl bg-zinc-100 border border-zinc-200 overflow-hidden relative group">
                  <img 
                    src="https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=500&auto=format&fit=crop" 
                    alt="Przed" 
                    className="w-full h-full object-cover opacity-80 grayscale"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex items-end p-3">
                    <span className="text-white font-medium text-sm">01.09.2023</span>
                  </div>
                </div>
                <p className="text-center text-sm font-semibold text-zinc-700">Start (92 kg)</p>
              </div>
              <div className="space-y-2">
                <div className="aspect-[3/4] rounded-xl bg-zinc-100 border border-emerald-200 overflow-hidden relative group shadow-sm shadow-emerald-500/10">
                  <img 
                    src="https://images.unsplash.com/photo-1581009137042-c552e485697a?q=80&w=500&auto=format&fit=crop" 
                    alt="Teraz" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/60 to-transparent flex items-end p-3">
                    <span className="text-white font-medium text-sm">Aktualne</span>
                  </div>
                </div>
                <p className="text-center text-sm font-semibold text-emerald-600">Teraz (85.5 kg)</p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Tips */}
            <div className="bg-emerald-50 rounded-2xl border border-emerald-100 p-6">
              <h3 className="font-bold text-emerald-900 mb-3 flex items-center gap-2">
                <Droplets size={18} className="text-emerald-600" />
                Wskazówki
              </h3>
              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm text-emerald-800">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>Wypijaj min. 3 litry wody dziennie.</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-emerald-800">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>Rób minimum 8000 kroków w DNT.</span>
                </li>
                <li className="flex items-start gap-2 text-sm text-emerald-800">
                  <CheckCircle2 size={16} className="text-emerald-500 shrink-0 mt-0.5" />
                  <span>Ostatni posiłek 2-3h przed snem.</span>
                </li>
              </ul>
            </div>

            {/* Diet Facts */}
            <div className="bg-blue-50 rounded-2xl border border-blue-100 p-6 flex flex-col">
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-blue-900 flex items-center gap-2">
                  <Lightbulb size={18} className="text-blue-600" />
                  Ciekawostka
                </h3>
                <button 
                  onClick={nextFact}
                  className="text-blue-500 hover:text-blue-700 transition-colors p-1"
                  title="Losuj kolejną ciekawostkę"
                >
                  <RefreshCw size={16} />
                </button>
              </div>
              <p className="text-sm text-blue-800 leading-relaxed flex-1">
                {dietFacts[factIndex]}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
