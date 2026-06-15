'use client';

import { useState } from 'react';
import { Users, FileText, TrendingUp, AlertCircle, Plus } from 'lucide-react';
import Sidebar from '../../components/Sidebar';

export default function Dashboard() {
  const [stats] = useState({
    clients: 248,
    invoices: 1284,
    revenue: '45.2M',
    unpaid: 37
  });

  return (
    <div className="flex h-screen bg-gray-50 dark:bg-gray-950">
      <Sidebar />
      
      <div className="flex-1 overflow-auto">
        <header className="bg-white dark:bg-gray-900 border-b p-6 flex justify-between items-center">
          <h1 className="text-3xl font-semibold">Tableau de Bord</h1>
          <button 
            className="bg-[#0F9D58] text-white px-6 py-3 rounded-xl flex items-center gap-2 hover:bg-[#0F9D58]/90 transition"
            onClick={() => alert('Nouvelle facture - Formulaire prêt')}
          >
            <Plus className="w-5 h-5" /> Nouvelle Facture
          </button>
        </header>

        <div className="p-8">
          {/* KPI Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {[
              { label: 'Total Clients', value: stats.clients, icon: Users, color: 'text-blue-600' },
              { label: 'Factures', value: stats.invoices, icon: FileText, color: 'text-[#0F9D58]' },
              { label: "Chiffre d'Affaires", value: `${stats.revenue} FCFA`, icon: TrendingUp, color: 'text-emerald-600' },
              { label: 'Impayées', value: stats.unpaid, icon: AlertCircle, color: 'text-orange-600' }
            ].map((stat, i) => (
              <div key={i} className="bg-white dark:bg-gray-900 p-6 rounded-2xl card border border-gray-100 dark:border-gray-800">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="text-sm text-gray-500 dark:text-gray-400">{stat.label}</p>
                    <p className="text-4xl font-semibold mt-2">{stat.value}</p>
                  </div>
                  <stat.icon className={`w-10 h-10 ${stat.color}`} />
                </div>
              </div>
            ))}
          </div>

          {/* Charts & Recent */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 bg-white dark:bg-gray-900 p-6 rounded-2xl border">
              <h3 className="font-semibold mb-4">CA Mensuel</h3>
              <div className="h-80 flex items-center justify-center border-2 border-dashed border-gray-200 dark:border-gray-700 rounded-xl">
                Graphique Recharts (à ajouter avec npm install recharts)
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 p-6 rounded-2xl border">
              <h3 className="font-semibold mb-4">Dernières Factures</h3>
              <div className="space-y-4">
                {['FAC-2026-0042', 'FAC-2026-0041', 'FAC-2026-0040'].map((num, i) => (
                  <div key={i} className="flex justify-between items-center p-3 bg-gray-50 dark:bg-gray-800 rounded-xl">
                    <div>
                      <p className="font-medium">{num}</p>
                      <p className="text-sm text-gray-500">Société ABC • 12 Juin</p>
                    </div>
                    <span className="px-3 py-1 bg-emerald-100 text-emerald-700 dark:bg-emerald-900 dark:text-emerald-400 rounded-full text-xs">Payée</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
