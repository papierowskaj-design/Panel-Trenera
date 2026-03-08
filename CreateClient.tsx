import React, { useState } from 'react';
import { ArrowLeft, Save, User, Activity, Ruler, HeartPulse, FileText } from 'lucide-react';
import { Client, BodyMetrics, HealthData } from '../types';

type Props = {
  onCancel: () => void;
  onSave: (client: Client) => void;
};

export function CreateClient({ onCancel, onSave }: Props) {
  const [activeTab, setActiveTab] = useState<'basic' | 'metrics' | 'health'>('basic');

  // Basic Info
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [age, setAge] = useState<number | ''>('');
  const [gender, setGender] = useState<'male' | 'female' | 'other'>('male');
  const [goal, setGoal] = useState('');
  const [notes, setNotes] = useState('');

  // Metrics
  const [weight, setWeight] = useState<number | ''>('');
  const [height, setHeight] = useState<number | ''>('');
  const [bodyFat, setBodyFat] = useState<number | ''>('');
  const [chest, setChest] = useState<number | ''>('');
  const [waist, setWaist] = useState<number | ''>('');
  const [hips, setHips] = useState<number | ''>('');
  const [biceps, setBiceps] = useState<number | ''>('');
  const [thighs, setThighs] = useState<number | ''>('');

  // Health
  const [injuries, setInjuries] = useState('');
  const [medications, setMedications] = useState('');
  const [dietaryRestrictions, setDietaryRestrictions] = useState('');
  const [activityLevel, setActivityLevel] = useState<HealthData['activityLevel']>('moderately_active');

  const handleSave = () => {
    if (!name.trim() || !email.trim()) return;

    const metrics: BodyMetrics = {
      weight: Number(weight) || 0,
      height: Number(height) || 0,
      ...(bodyFat ? { bodyFat: Number(bodyFat) } : {}),
      ...(chest ? { chest: Number(chest) } : {}),
      ...(waist ? { waist: Number(waist) } : {}),
      ...(hips ? { hips: Number(hips) } : {}),
      ...(biceps ? { biceps: Number(biceps) } : {}),
      ...(thighs ? { thighs: Number(thighs) } : {}),
    };

    const health: HealthData = {
      injuries,
      medications,
      dietaryRestrictions,
      activityLevel,
    };

    const newClient: Client = {
      id: Date.now().toString(),
      name,
      email,
      phone,
      goal,
      status: 'active',
      lastSession: 'Brak',
      avatarUrl: `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&background=10b981&color=fff`,
      age: Number(age) || undefined,
      gender,
      metrics,
      health,
      notes,
    };

    onSave(newClient);
  };

  const tabs = [
    { id: 'basic', label: 'Dane podstawowe', icon: User },
    { id: 'metrics', label: 'Pomiary sylwetki', icon: Ruler },
    { id: 'health', label: 'Zdrowie i tryb życia', icon: HeartPulse },
  ];

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-300">
      <header className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <button 
            onClick={onCancel}
            className="p-2.5 hover:bg-zinc-200 bg-zinc-100 text-zinc-600 rounded-xl transition-colors shrink-0"
          >
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-zinc-900 tracking-tight">Nowy Klient</h1>
            <p className="text-sm sm:text-base text-zinc-500 mt-1">Dodaj pełen profil do metamorfozy sylwetki</p>
          </div>
        </div>
        <button 
          onClick={handleSave}
          disabled={!name.trim() || !email.trim()}
          className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 disabled:bg-emerald-300 disabled:cursor-not-allowed text-white px-6 py-2.5 rounded-xl font-medium transition-colors shadow-sm shadow-emerald-500/20 w-full sm:w-auto"
        >
          <Save size={20} />
          Zapisz Profil
        </button>
      </header>

      <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden">
        <div className="flex border-b border-zinc-100 overflow-x-auto">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-6 py-4 text-sm font-medium transition-colors whitespace-nowrap ${
                  isActive 
                    ? 'text-emerald-600 border-b-2 border-emerald-500 bg-emerald-50/30' 
                    : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-50'
                }`}
              >
                <Icon size={18} />
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="p-6 md:p-8">
          {activeTab === 'basic' && (
            <div className="space-y-6 animate-in fade-in">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Imię i nazwisko *</label>
                  <input
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Jan Kowalski"
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Email *</label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="jan@example.com"
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Telefon</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+48 123 456 789"
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1.5">Wiek</label>
                    <input
                      type="number"
                      value={age}
                      onChange={(e) => setAge(e.target.value ? Number(e.target.value) : '')}
                      placeholder="np. 30"
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1.5">Płeć</label>
                    <select
                      value={gender}
                      onChange={(e) => setGender(e.target.value as any)}
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all appearance-none"
                    >
                      <option value="male">Mężczyzna</option>
                      <option value="female">Kobieta</option>
                      <option value="other">Inna</option>
                    </select>
                  </div>
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Główny cel treningowy</label>
                  <input
                    type="text"
                    value={goal}
                    onChange={(e) => setGoal(e.target.value)}
                    placeholder="np. Redukcja 10kg, poprawa kondycji"
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5 flex items-center gap-2">
                    <FileText size={16} className="text-zinc-400" />
                    Notatki ogólne
                  </label>
                  <textarea
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Dodatkowe informacje o kliencie..."
                    rows={4}
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-none"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'metrics' && (
            <div className="space-y-8 animate-in fade-in">
              <div>
                <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wider mb-4 border-b border-zinc-100 pb-2">Podstawowe parametry</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1.5">Waga (kg)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={weight}
                      onChange={(e) => setWeight(e.target.value ? Number(e.target.value) : '')}
                      placeholder="np. 85.5"
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1.5">Wzrost (cm)</label>
                    <input
                      type="number"
                      value={height}
                      onChange={(e) => setHeight(e.target.value ? Number(e.target.value) : '')}
                      placeholder="np. 180"
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1.5">Szacowany BF (%)</label>
                    <input
                      type="number"
                      step="0.1"
                      value={bodyFat}
                      onChange={(e) => setBodyFat(e.target.value ? Number(e.target.value) : '')}
                      placeholder="np. 15"
                      className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-sm font-bold text-zinc-900 uppercase tracking-wider mb-4 border-b border-zinc-100 pb-2">Obwody (cm)</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-zinc-500 mb-1.5">Klatka piersiowa</label>
                    <input
                      type="number"
                      step="0.5"
                      value={chest}
                      onChange={(e) => setChest(e.target.value ? Number(e.target.value) : '')}
                      className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-500 mb-1.5">Talia (Pępek)</label>
                    <input
                      type="number"
                      step="0.5"
                      value={waist}
                      onChange={(e) => setWaist(e.target.value ? Number(e.target.value) : '')}
                      className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-500 mb-1.5">Biodra</label>
                    <input
                      type="number"
                      step="0.5"
                      value={hips}
                      onChange={(e) => setHips(e.target.value ? Number(e.target.value) : '')}
                      className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-500 mb-1.5">Biceps</label>
                    <input
                      type="number"
                      step="0.5"
                      value={biceps}
                      onChange={(e) => setBiceps(e.target.value ? Number(e.target.value) : '')}
                      className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-zinc-500 mb-1.5">Udo</label>
                    <input
                      type="number"
                      step="0.5"
                      value={thighs}
                      onChange={(e) => setThighs(e.target.value ? Number(e.target.value) : '')}
                      className="w-full px-3 py-2 bg-zinc-50 border border-zinc-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                    />
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'health' && (
            <div className="space-y-6 animate-in fade-in">
              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Poziom aktywności fizycznej (poza treningami)</label>
                <select
                  value={activityLevel}
                  onChange={(e) => setActivityLevel(e.target.value as any)}
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all appearance-none"
                >
                  <option value="sedentary">Siedzący (brak ćwiczeń, praca biurowa)</option>
                  <option value="lightly_active">Lekko aktywny (lekkie ćwiczenia 1-3 dni w tyg.)</option>
                  <option value="moderately_active">Umiarkowanie aktywny (ćwiczenia 3-5 dni w tyg.)</option>
                  <option value="very_active">Bardzo aktywny (ciężkie ćwiczenia 6-7 dni w tyg.)</option>
                  <option value="extra_active">Ekstra aktywny (bardzo ciężka praca fizyczna/treningi 2x dziennie)</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Przebyte kontuzje i urazy</label>
                <textarea
                  value={injuries}
                  onChange={(e) => setInjuries(e.target.value)}
                  placeholder="Opisz wszelkie kontuzje, bóle stawów, problemy z kręgosłupem..."
                  rows={3}
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Choroby przewlekłe i przyjmowane leki</label>
                <textarea
                  value={medications}
                  onChange={(e) => setMedications(e.target.value)}
                  placeholder="Nadciśnienie, cukrzyca, astma, stałe leki..."
                  rows={3}
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-none"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-zinc-700 mb-1.5">Alergie i preferencje żywieniowe</label>
                <textarea
                  value={dietaryRestrictions}
                  onChange={(e) => setDietaryRestrictions(e.target.value)}
                  placeholder="Nietolerancja laktozy, dieta wegańska, alergie pokarmowe..."
                  rows={3}
                  className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-none"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
