import React, { useState } from 'react';
import {
  Wallet,
  ArrowUpRight,
  CheckCircle2,
  Download,
  TrendingUp,
  Smartphone,
  Clock,
  ShieldCheck,
} from 'lucide-react';
import { toast } from 'react-toastify';

export default function FinanceDashboard() {
  const [payouts, setPayouts] = useState([
    {
      id: 'PAY-01',
      partner: 'Flotte Express Kinshasa (25 Taxis)',
      phone: '+243 81 440 2210 (M-Pesa)',
      gross: '4 200 000 FC',
      rate: '20%',
      dueNumeric: 840000,
      due: '840 000 FC',
      status: 'PENDING',
    },
    {
      id: 'PAY-02',
      partner: 'Université de Kinshasa (UNIKIN)',
      phone: '+243 99 810 5500 (Airtel Money)',
      gross: '6 800 000 FC',
      rate: '15%',
      dueNumeric: 1020000,
      due: '1 020 000 FC',
      status: 'PENDING',
    },
    {
      id: 'PAY-03',
      partner: 'Transco Ligne 12 • Bd du 30 Juin',
      phone: '+243 89 320 1100 (Orange Money)',
      gross: '3 100 000 FC',
      rate: '20%',
      dueNumeric: 620000,
      due: '620 000 FC',
      status: 'PAID',
      paidAt: 'Hier, 16:40',
    },
  ]);

  const handlePayout = (id, partnerName, amount) => {
    setPayouts((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, status: 'PAID', paidAt: 'À l’instant' }
          : item
      )
    );
    toast.success(`Virement Mobile Money de ${amount} initié pour ${partnerName}`);
  };

  const totalRemainingDue = payouts
    .filter((p) => p.status === 'PENDING')
    .reduce((acc, item) => acc + item.dueNumeric, 0);

  return (
    <div className="space-y-6">
      {/* En-tête + Export */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-stone-950">
            Revenus & Commissions Partenaires (Revenue Share)
          </h2>
          <p className="text-xs text-stone-500">
            Calcul automatique des reversements aux propriétaires de flottes et institutions
          </p>
        </div>

        <button
          type="button"
          onClick={() => toast.info('Relevé financier mensuel WIMO RDC téléchargé (CSV)')}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-stone-50 border border-stone-200 text-stone-800 text-xs font-semibold transition self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5 text-amber-800" /> Exporter le relevé
        </button>
      </div>

      {/* 3 Cartes KPIs Financières */}
      <div className="grid sm:grid-cols-3 gap-4">
        <div className="bg-stone-950 !text-white p-6 rounded-2xl border border-stone-800 shadow-sm">
          <p className="text-xs text-stone-400">Chiffre d’affaires brut (Mois en cours)</p>
          <p className="text-2xl lg:text-3xl font-bold mt-1.5 text-amber-400">14 100 000 FC</p>
          <p className="text-xs text-emerald-400 mt-2 flex items-center gap-1">
            <ArrowUpRight className="w-4 h-4" /> +24.5% par rapport au mois dernier
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-stone-200">
          <p className="text-xs text-stone-500">Commissions partenaires à reverser</p>
          <p className="text-2xl lg:text-3xl font-bold mt-1.5 text-stone-950">
            {totalRemainingDue.toLocaleString('fr-FR')} FC
          </p>
          <p className="text-xs text-stone-500 mt-2 flex items-center gap-1">
            <Smartphone className="w-3.5 h-3.5 text-amber-800" /> Reversement Mobile Money B2C
          </p>
        </div>

        <div className="bg-white p-6 rounded-2xl border border-stone-200">
          <p className="text-xs text-stone-500">Revenu Net WIMO RDC</p>
          <p className="text-2xl lg:text-3xl font-bold mt-1.5 text-emerald-700">11 620 000 FC</p>
          <p className="text-xs text-stone-500 mt-2 flex items-center gap-1">
            <TrendingUp className="w-3.5 h-3.5 text-emerald-600" /> Après partage partenaires
          </p>
        </div>
      </div>

      {/* Liste des soldes à reverser */}
      <div className="bg-white rounded-2xl border border-stone-200 p-5 sm:p-6 space-y-4">
        <div className="flex items-center justify-between border-b border-stone-100 pb-3">
          <div>
            <h3 className="text-sm font-bold text-stone-950">Soldes & Reversements par partenaire</h3>
            <p className="text-[11px] text-stone-500">
              Virements instantanés via API PawaPay Payouts RDC
            </p>
          </div>
          <span className="hidden sm:inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
            <ShieldCheck className="w-3.5 h-3.5" /> Comptabilité certifiée
          </span>
        </div>

        <div className="divide-y divide-stone-100">
          {payouts.map((p) => (
            <div
              key={p.id}
              className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
            >
              <div className="space-y-1">
                <p className="font-bold text-sm text-stone-900">{p.partner}</p>
                <p className="text-xs text-stone-500">
                  Volume généré : <strong>{p.gross}</strong> • Commission : <strong>{p.rate}</strong>
                </p>
                <p className="text-[11px] text-stone-400 flex items-center gap-1">
                  <Smartphone className="w-3 h-3 text-amber-800" /> Compte : {p.phone}
                </p>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-3 pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-100">
                <span className="font-extrabold text-sm text-amber-900">{p.due}</span>

                {p.status === 'PENDING' ? (
                  <button
                    type="button"
                    onClick={() => handlePayout(p.id, p.partner, p.due)}
                    className="px-3.5 py-2 rounded-xl bg-stone-950 !text-white text-xs font-semibold hover:bg-stone-800 transition flex items-center gap-1.5 shadow-2xs"
                  >
                    <Wallet className="w-3.5 h-3.5 text-amber-400" />
                    <span className="!text-white">Reverser</span>
                  </button>
                ) : (
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Reversé ({p.paidAt})
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
