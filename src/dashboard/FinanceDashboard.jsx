import React from 'react';
import { Wallet, ArrowUpRight } from 'lucide-react';
import { toast } from 'react-toastify';

export default function FinanceDashboard() {
  const payouts = [
    { partner: 'Flotte Express Kinshasa (25 Taxis)', gross: '4 200 000 FC', rate: '20%', due: '840 000 FC' },
    { partner: 'Université de Kinshasa (UNIKIN)', gross: '6 800 000 FC', rate: '15%', due: '1 020 000 FC' },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-lg font-bold text-stone-950">Revenus & Commissions Partenaires (Revenue Share)</h2>
        <p className="text-xs text-stone-500">Calcul automatique des reversements aux propriétaires de flottes et institutions</p>
      </div>

      <div className="grid sm:grid-cols-2 gap-4">
        <div className="bg-stone-950 text-white p-6 rounded-2xl">
          <p className="text-xs text-stone-400">Chiffre d'affaires brut (Mois en cours)</p>
          <p className="text-3xl font-bold mt-1 text-amber-400">11 000 000 FC</p>
          <p className="text-xs text-emerald-400 mt-2 flex items-center gap-1">
            <ArrowUpRight className="w-4 h-4" /> +24.5% par rapport au mois dernier
          </p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-stone-200">
          <p className="text-xs text-stone-500">Commissions partenaires à reverser</p>
          <p className="text-3xl font-bold mt-1 text-stone-950">1 860 000 FC</p>
          <p className="text-xs text-stone-500 mt-2">Reversement automatique via Mobile Money B2C</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200 p-5 space-y-4">
        <h3 className="text-sm font-bold text-stone-950">Soldes à reverser par partenaire</h3>
        <div className="divide-y divide-stone-100">
          {payouts.map((p) => (
            <div key={p.partner} className="py-3.5 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <p className="font-semibold text-sm text-stone-900">{p.partner}</p>
                <p className="text-xs text-stone-500">Volume généré : {p.gross} • Taux : {p.rate}</p>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-bold text-sm text-amber-900">{p.due}</span>
                <button
                  onClick={() => toast.success(`Ordre de virement Mobile Money initié pour ${p.partner}`)}
                  className="px-3 py-1.5 rounded-xl bg-stone-950 text-white text-xs font-semibold hover:bg-stone-800 flex items-center gap-1.5"
                >
                  <Wallet className="w-3.5 h-3.5 text-amber-400" /> Reverser
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
