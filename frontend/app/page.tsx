import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-[#0F9D58] to-emerald-700 flex items-center justify-center">
      <div className="text-center text-white max-w-2xl px-6">
        <h1 className="text-7xl font-bold mb-6">InvoiceSaaS</h1>
        <p className="text-2xl mb-8">La solution de facturation automatique pour cabinets d'expertise comptable</p>
        <div className="flex gap-4 justify-center">
          <Link href="/dashboard" className="bg-white text-[#0F9D58] px-10 py-4 rounded-2xl font-semibold text-lg hover:bg-gray-100 transition">
            Accéder au Tableau de Bord
          </Link>
          <a href="https://github.com" target="_blank" className="border border-white/30 px-10 py-4 rounded-2xl font-semibold text-lg hover:bg-white/10 transition">
            Voir sur GitHub
          </a>
        </div>
      </div>
    </div>
  );
}
