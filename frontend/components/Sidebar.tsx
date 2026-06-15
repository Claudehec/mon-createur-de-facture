'use client';

import Link from 'next/link';
import { Home, Users, Package, FileText, FileCheck, CreditCard, Settings, LogOut } from 'lucide-react';

export default function Sidebar() {
  const navItems = [
    { icon: Home, label: 'Tableau de Bord', href: '/dashboard' },
    { icon: Users, label: 'Clients', href: '/clients' },
    { icon: Package, label: 'Prestations', href: '/prestations' },
    { icon: FileText, label: 'Factures', href: '/invoices' },
    { icon: FileCheck, label: 'Devis', href: '/quotes' },
    { icon: CreditCard, label: 'Paiements', href: '/payments' },
    { icon: Settings, label: 'Paramètres', href: '/settings' },
  ];

  return (
    <div className="w-72 bg-white dark:bg-gray-900 border-r border-gray-200 dark:border-gray-800 h-screen flex flex-col">
      <div className="p-6 border-b">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-[#0F9D58] rounded-xl flex items-center justify-center text-white font-bold">IS</div>
          <div>
            <h1 className="font-semibold text-xl">InvoiceSaaS</h1>
            <p className="text-xs text-gray-500">Cabinet Comptable</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-4">
        {navItems.map((item, i) => (
          <Link
            key={i}
            href={item.href}
            className="flex items-center gap-3 px-4 py-3 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-xl mb-1 transition"
          >
            <item.icon className="w-5 h-5" />
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="p-4 border-t">
        <div className="flex items-center gap-3 p-3">
          <div className="w-9 h-9 bg-gray-200 dark:bg-gray-700 rounded-full"></div>
          <div className="flex-1">
            <p className="font-medium">Jean Dupont</p>
            <p className="text-xs text-gray-500">Comptable</p>
          </div>
          <LogOut className="w-5 h-5 text-gray-400 cursor-pointer" />
        </div>
      </div>
    </div>
  );
}
