import React from 'react';
import { Wallet, TrendingUp, Package, ArrowUpRight } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { products } from '../data';

export function Finance() {
  const totalRevenue = products.reduce((sum, p) => sum + p.price * p.sold, 0);
  const totalSold = products.reduce((sum, p) => sum + p.sold, 0);
  const averageOrderValue = totalSold > 0 ? Math.round(totalRevenue / totalSold) : 0;

  const chartData = products.map(p => ({
    name: p.name.replace('Pakiet ', '').replace(' treningów', ''),
    sprzedaz: p.sold,
    przychód: p.price * p.sold
  }));

  return (
    <div className="p-8 max-w-7xl mx-auto space-y-8 animate-in fade-in duration-300">
      <header>
        <h1 className="text-3xl font-bold text-zinc-900 tracking-tight">Finanse</h1>
        <p className="text-zinc-500 mt-1">Podsumowanie sprzedaży i przychodów w tym miesiącu</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-xl bg-emerald-50 text-emerald-600">
              <Wallet size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-500">Przychód (Miesiąc)</p>
              <h3 className="text-2xl font-bold text-zinc-900">{totalRevenue} zł</h3>
            </div>
          </div>
          <div className="flex items-center gap-1 text-sm text-emerald-600 font-medium bg-emerald-50/50 w-fit px-2.5 py-1 rounded-lg">
            <ArrowUpRight size={16} />
            <span>+12% vs zeszły miesiąc</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-xl bg-blue-50 text-blue-600">
              <Package size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-500">Sprzedane pakiety</p>
              <h3 className="text-2xl font-bold text-zinc-900">{totalSold} szt.</h3>
            </div>
          </div>
          <div className="flex items-center gap-1 text-sm text-zinc-500 bg-zinc-50 w-fit px-2.5 py-1 rounded-lg">
            <span>W bieżącym miesiącu</span>
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-zinc-100 shadow-sm flex flex-col justify-between">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-xl bg-purple-50 text-purple-600">
              <TrendingUp size={24} />
            </div>
            <div>
              <p className="text-sm font-medium text-zinc-500">Średnia wartość zamówienia</p>
              <h3 className="text-2xl font-bold text-zinc-900">{averageOrderValue} zł</h3>
            </div>
          </div>
          <div className="flex items-center gap-1 text-sm text-zinc-500 bg-zinc-50 w-fit px-2.5 py-1 rounded-lg">
            <span>Na jednego klienta</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 bg-white rounded-2xl border border-zinc-100 shadow-sm p-6">
          <h2 className="text-xl font-bold text-zinc-900 mb-6">Sprzedaż pakietów (ilość)</h2>
          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e4e4e7" />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 12 }} allowDecimals={false} />
                <Tooltip 
                  cursor={{ fill: '#f4f4f5' }}
                  contentStyle={{ borderRadius: '12px', border: '1px solid #e4e4e7', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }}
                />
                <Bar dataKey="sprzedaz" name="Ilość (szt.)" radius={[4, 4, 0, 0]}>
                  {chartData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.sprzedaz > 0 ? '#10b981' : '#e4e4e7'} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-white rounded-2xl border border-zinc-100 shadow-sm p-6">
          <h2 className="text-xl font-bold text-zinc-900 mb-6">Cennik i wyniki</h2>
          <div className="space-y-4">
            {products.map((product) => (
              <div key={product.id} className="flex items-center justify-between p-4 rounded-xl border border-zinc-100 hover:border-emerald-200 transition-colors bg-zinc-50/50 group">
                <div>
                  <h3 className="font-semibold text-zinc-900">{product.name}</h3>
                  <p className="text-sm text-zinc-500">{product.price} zł</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium text-zinc-900">{product.sold} szt.</p>
                  <p className={`text-xs font-semibold ${product.sold > 0 ? 'text-emerald-600' : 'text-zinc-400'}`}>
                    {product.price * product.sold} zł
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
