import React, { useState } from 'react';
import { User, Bell, Shield, CreditCard, Save } from 'lucide-react';

export function Settings() {
  const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'business'>('profile');

  return (
    <div className="p-8 max-w-5xl mx-auto space-y-8 animate-in fade-in duration-300">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">Ustawienia</h1>
          <p className="text-zinc-500 mt-1">Zarządzaj swoim profilem i preferencjami aplikacji</p>
        </div>
        <button className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-6 py-2.5 rounded-xl font-medium transition-colors shadow-sm shadow-emerald-500/20 w-full md:w-auto">
          <Save size={20} />
          Zapisz zmiany
        </button>
      </header>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Settings Navigation */}
        <div className="w-full md:w-64 shrink-0 space-y-1">
          <button
            onClick={() => setActiveTab('profile')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
              activeTab === 'profile'
                ? 'bg-white text-emerald-600 shadow-sm border border-zinc-200'
                : 'text-zinc-600 hover:bg-zinc-100'
            }`}
          >
            <User size={18} />
            Profil Trenera
          </button>
          <button
            onClick={() => setActiveTab('business')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
              activeTab === 'business'
                ? 'bg-white text-emerald-600 shadow-sm border border-zinc-200'
                : 'text-zinc-600 hover:bg-zinc-100'
            }`}
          >
            <CreditCard size={18} />
            Ustawienia Biznesowe
          </button>
          <button
            onClick={() => setActiveTab('notifications')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors ${
              activeTab === 'notifications'
                ? 'bg-white text-emerald-600 shadow-sm border border-zinc-200'
                : 'text-zinc-600 hover:bg-zinc-100'
            }`}
          >
            <Bell size={18} />
            Powiadomienia
          </button>
          <button
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-zinc-600 hover:bg-zinc-100 transition-colors"
          >
            <Shield size={18} />
            Bezpieczeństwo
          </button>
        </div>

        {/* Settings Content */}
        <div className="flex-1">
          {activeTab === 'profile' && (
            <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm p-6 space-y-6 animate-in fade-in">
              <h2 className="text-lg font-bold text-zinc-900 border-b border-zinc-100 pb-4">Dane Personalne</h2>
              
              <div className="flex items-center gap-6">
                <div className="w-24 h-24 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 font-bold text-3xl border-4 border-white shadow-sm">
                  R
                </div>
                <div>
                  <button className="px-4 py-2 bg-zinc-100 hover:bg-zinc-200 text-zinc-700 font-medium rounded-lg text-sm transition-colors mb-2">
                    Zmień zdjęcie
                  </button>
                  <p className="text-xs text-zinc-500">Zalecany format: JPG, PNG. Max 2MB.</p>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Imię i nazwisko</label>
                  <input
                    type="text"
                    defaultValue="Trener Rezult"
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Adres Email</label>
                  <input
                    type="email"
                    defaultValue="kontakt@rezult.pl"
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Telefon</label>
                  <input
                    type="tel"
                    defaultValue="+48 123 456 789"
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Specjalizacja</label>
                  <input
                    type="text"
                    defaultValue="Trening Siłowy & Redukcja"
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  />
                </div>
                <div className="md:col-span-2">
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Bio (widoczne dla klientów)</label>
                  <textarea
                    rows={4}
                    defaultValue="Cześć! Jestem certyfikowanym trenerem personalnym z 5-letnim stażem. Pomagam w bezpieczny i efektywny sposób osiągnąć wymarzoną sylwetkę."
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all resize-none"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'business' && (
            <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm p-6 space-y-6 animate-in fade-in">
              <h2 className="text-lg font-bold text-zinc-900 border-b border-zinc-100 pb-4">Ustawienia Biznesowe</h2>
              
              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Nazwa firmy / Działalności</label>
                  <input
                    type="text"
                    defaultValue="Rezult Treningi Personalne"
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  />
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1.5">Domyślny czas treningu (min)</label>
                    <select className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all appearance-none">
                      <option value="45">45 minut</option>
                      <option value="60" selected>60 minut</option>
                      <option value="90">90 minut</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-zinc-700 mb-1.5">Waluta</label>
                    <select className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all appearance-none">
                      <option value="PLN" selected>PLN (zł)</option>
                      <option value="EUR">EUR (€)</option>
                      <option value="USD">USD ($)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-zinc-700 mb-1.5">Regulamin dla klientów (Link)</label>
                  <input
                    type="url"
                    placeholder="https://twojastrona.pl/regulamin"
                    className="w-full px-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
                  />
                </div>
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="bg-white rounded-2xl border border-zinc-200 shadow-sm p-6 space-y-6 animate-in fade-in">
              <h2 className="text-lg font-bold text-zinc-900 border-b border-zinc-100 pb-4">Powiadomienia</h2>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-zinc-50 rounded-xl border border-zinc-100">
                  <div>
                    <h3 className="font-medium text-zinc-900">Nowy klient</h3>
                    <p className="text-sm text-zinc-500">Otrzymuj powiadomienia, gdy dodasz nowego klienta</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-zinc-50 rounded-xl border border-zinc-100">
                  <div>
                    <h3 className="font-medium text-zinc-900">Przypomnienia o treningu</h3>
                    <p className="text-sm text-zinc-500">Powiadomienie na 2 godziny przed zaplanowanym treningiem</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                  </label>
                </div>

                <div className="flex items-center justify-between p-4 bg-zinc-50 rounded-xl border border-zinc-100">
                  <div>
                    <h3 className="font-medium text-zinc-900">Koniec pakietu klienta</h3>
                    <p className="text-sm text-zinc-500">Powiadomienie, gdy klientowi zostaną 2 treningi w pakiecie</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-zinc-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-emerald-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-zinc-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-emerald-500"></div>
                  </label>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
