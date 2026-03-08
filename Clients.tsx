import React, { useState } from 'react';
import { Search, Plus, MoreVertical, Mail, Phone } from 'lucide-react';
import { mockClients } from '../data';
import { CreateClient } from './CreateClient';
import { Client } from '../types';

export function Clients() {
  const [searchTerm, setSearchTerm] = useState('');
  const [isCreating, setIsCreating] = useState(false);
  const [clients, setClients] = useState<Client[]>(mockClients);

  const filteredClients = clients.filter(c => 
    c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    c.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isCreating) {
    return (
      <CreateClient 
        onCancel={() => setIsCreating(false)}
        onSave={(newClient) => {
          setClients([...clients, newClient]);
          setIsCreating(false);
        }}
      />
    );
  }

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      <header className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">Klienci</h1>
          <p className="text-zinc-500 mt-1">Zarządzaj swoimi podopiecznymi ({clients.length})</p>
        </div>
        <button 
          onClick={() => setIsCreating(true)}
          className="flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-medium transition-colors shadow-sm shadow-emerald-500/20 w-full md:w-auto"
        >
          <Plus size={20} />
          Dodaj Klienta
        </button>
      </header>

      <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm overflow-hidden">
        <div className="p-4 border-b border-zinc-100 flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-400" size={20} />
            <input
              type="text"
              placeholder="Szukaj klienta..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 bg-zinc-50 border border-zinc-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500 transition-all"
            />
          </div>
          <div className="flex items-center gap-2 text-sm font-medium text-zinc-600">
            <span className="px-3 py-1 bg-zinc-100 rounded-lg cursor-pointer hover:bg-zinc-200">Wszyscy</span>
            <span className="px-3 py-1 hover:bg-zinc-100 rounded-lg cursor-pointer text-zinc-400">Aktywni</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse whitespace-nowrap">
            <thead>
              <tr className="bg-zinc-50/50 text-zinc-500 text-xs uppercase tracking-wider">
                <th className="px-6 py-4 font-medium">Klient</th>
                <th className="px-6 py-4 font-medium">Kontakt</th>
                <th className="px-6 py-4 font-medium">Cel Treningowy</th>
                <th className="px-6 py-4 font-medium">Status</th>
                <th className="px-6 py-4 font-medium text-right">Akcje</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-100">
              {filteredClients.map((client) => (
                <tr key={client.id} className="hover:bg-zinc-50/50 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <img src={client.avatarUrl} alt={client.name} className="w-10 h-10 rounded-full object-cover border border-zinc-200" />
                      <div>
                        <p className="font-semibold text-zinc-900">{client.name}</p>
                        <p className="text-xs text-zinc-500">Ostatni trening: {client.lastSession}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-2 text-sm text-zinc-600">
                        <Mail size={14} className="text-zinc-400" />
                        {client.email}
                      </div>
                      <div className="flex items-center gap-2 text-sm text-zinc-600">
                        <Phone size={14} className="text-zinc-400" />
                        {client.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-zinc-700 font-medium">
                    {client.goal}
                  </td>
                  <td className="px-6 py-4">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      client.status === 'active' ? 'bg-emerald-100 text-emerald-700' : 'bg-zinc-100 text-zinc-700'
                    }`}>
                      {client.status === 'active' ? 'Aktywny' : 'Nieaktywny'}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <button className="p-2 text-zinc-400 hover:text-zinc-900 hover:bg-zinc-100 rounded-lg transition-colors opacity-0 group-hover:opacity-100">
                      <MoreVertical size={20} />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredClients.length === 0 && (
            <div className="p-12 text-center text-zinc-500">
              Nie znaleziono klientów pasujących do wyszukiwania.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
