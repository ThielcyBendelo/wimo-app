import React, { useState } from 'react';
import {
  CheckCircle2,
  Clock,
  Search,
  Download,
  RefreshCw,
  Smartphone,
  Wallet,
  Ticket,
} from 'lucide-react';
import { toast } from 'react-toastify';

export default function PaymentManagement() {
  const [txs, setTxs] = useState([
    {
      ref: 'WIMO-8A91C2',
      phone: '+243 81 452 9011',
      operator: 'MPESA',
      amountNumeric: 500,
      amount: '500 FC',
      site: 'TAXI_KIN_042',
      status: 'SUCCESS',
      date: 'Aujourd’hui, 14:22',
    },
    {
      ref: 'WIMO-7B30E4',
      phone: '+243 99 104 8832',
      operator: 'AIRTEL',
      amountNumeric: 2500,
      amount: '2 500 FC',
      site: 'UNIKIN_SCI_01',
      status: 'SUCCESS',
      date: 'Aujourd’hui, 14:18',
    },
    {
      ref: 'WIMO-6C12D9',
      phone: '+243 89 330 1120',
      operator: 'ORANGE',
      amountNumeric: 1000,
      amount: '1 000 FC',
      site: 'TRANSCO_L12_09',
      status: 'PENDING',
      date: 'Aujourd’hui, 14:15',
    },
    {
      ref: 'VCH-WIMO-8492',
      phone: 'Ticket Prépayé Cash',
      operator: 'VOUCHER',
      amountNumeric: 500,
      amount: '500 FC',
      site: 'TAXI_KIN_042',
      status: 'SUCCESS',
      date: 'Aujourd’hui, 13:58',
    },
  ]);

  const [operatorFilter, setOperatorFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');

  const handleConfirmPending = (ref) => {
    setTxs((prev) =>
      prev.map((t) => (t.ref === ref ? { ...t, status: 'SUCCESS' } : t))
    );
    toast.success(`Transaction ${ref} synchronisée et validée via PawaPay !`);
  };

  const filteredTxs = txs.filter((t) => {
    const matchesOp = operatorFilter === 'ALL' || t.operator === operatorFilter;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      t.ref.toLowerCase().includes(q) ||
      t.phone.toLowerCase().includes(q) ||
      t.site.toLowerCase().includes(q);
    return matchesOp && matchesSearch;
  });

  const totalValidatedCdf = txs
    .filter((t) => t.status === 'SUCCESS')
    .reduce((acc, t) => acc + t.amountNumeric, 0);

  const pendingCount = txs.filter((t) => t.status === 'PENDING').length;

  const getOperatorBadge = (op) => {
    if (op === 'MPESA') return 'bg-red-50 text-red-700 border-red-200';
    if (op === 'AIRTEL') return 'bg-rose-50 text-rose-700 border-rose-200';
    if (op === 'ORANGE') return 'bg-orange-50 text-orange-700 border-orange-200';
    return 'bg-amber-50 text-amber-900 border-amber-200';
  };

  return (
    <div className="space-y-6">
      {/* En-tête + Export */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-stone-950">Transactions Mobile Money & Tickets</h2>
          <p className="text-xs text-stone-500">
            Suivi en temps réel des encaissements M-Pesa, Airtel Money, Orange Money & Vouchers RDC
          </p>
        </div>

        <button
          type="button"
          onClick={() => toast.success('Journal des transactions Mobile Money exporté (CSV) !')}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-stone-50 border border-stone-200 text-stone-800 text-xs font-semibold transition self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5 text-amber-800" /> Exporter CSV
        </button>
      </div>

      {/* Mini KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white p-4 rounded-2xl border border-stone-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-stone-500">Encaissements validés (extrait)</p>
            <p className="text-xl font-bold text-stone-950 mt-0.5">
              {totalValidatedCdf.toLocaleString('fr-FR')} FC
            </p>
          </div>
          <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-700 flex items-center justify-center">
            <Wallet className="w-4 h-4" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-stone-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-stone-500">Transactions affichées</p>
            <p className="text-xl font-bold text-stone-950 mt-0.5">{filteredTxs.length}</p>
          </div>
          <div className="w-9 h-9 rounded-xl bg-stone-100 text-stone-800 flex items-center justify-center">
            <Smartphone className="w-4 h-4" />
          </div>
        </div>

        <div className="bg-white p-4 rounded-2xl border border-stone-200 flex items-center justify-between">
          <div>
            <p className="text-xs text-stone-500">En attente de confirmation PIN</p>
            <p className="text-xl font-bold text-amber-800 mt-0.5">{pendingCount}</p>
          </div>
          <div className="w-9 h-9 rounded-xl bg-amber-50 text-amber-800 flex items-center justify-center">
            <Clock className="w-4 h-4" />
          </div>
        </div>
      </div>

      {/* Filtres & Recherche */}
      <div className="bg-white p-4 rounded-2xl border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'ALL', label: 'Tous' },
            { id: 'MPESA', label: 'M-Pesa' },
            { id: 'AIRTEL', label: 'Airtel Money' },
            { id: 'ORANGE', label: 'Orange Money' },
            { id: 'VOUCHER', label: 'Tickets Cash' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setOperatorFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                operatorFilter === tab.id
                  ? 'bg-stone-950 !text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
          <input
            type="text"
            style={{ fontSize: '16px' }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Référence, numéro ou NAS..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:border-amber-800"
          />
        </div>
      </div>

      {/* Tableau des transactions */}
      <div className="bg-white rounded-2xl border border-stone-200 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-stone-50 border-b border-stone-200 text-[11px] uppercase text-stone-500">
              <th className="py-3 px-4">Référence</th>
              <th className="py-3 px-4">Client</th>
              <th className="py-3 px-4">Opérateur</th>
              <th className="py-3 px-4">Montant</th>
              <th className="py-3 px-4">Point d’accès</th>
              <th className="py-3 px-4">Date</th>
              <th className="py-3 px-4">Statut</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 text-xs">
            {filteredTxs.map((t) => (
              <tr key={t.ref} className="hover:bg-stone-50 transition">
                <td className="py-3.5 px-4 font-mono font-semibold text-stone-900">{t.ref}</td>
                <td className="py-3.5 px-4 text-stone-700">{t.phone}</td>
                <td className="py-3.5 px-4">
                  <span
                    className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[10px] font-bold ${getOperatorBadge(
                      t.operator
                    )}`}
                  >
                    {t.operator === 'VOUCHER' && <Ticket className="w-3 h-3" />}
                    {t.operator}
                  </span>
                </td>
                <td className="py-3.5 px-4 font-bold text-stone-950">{t.amount}</td>
                <td className="py-3.5 px-4 font-mono text-stone-600">{t.site}</td>
                <td className="py-3.5 px-4 text-stone-500">{t.date}</td>
                <td className="py-3.5 px-4">
                  {t.status === 'SUCCESS' ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Validé
                    </span>
                  ) : (
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 text-amber-700 font-semibold">
                        <Clock className="w-3.5 h-3.5" /> En attente
                      </span>
                      <button
                        type="button"
                        onClick={() => handleConfirmPending(t.ref)}
                        title="Vérifier le statut PawaPay"
                        className="p-1 rounded-lg bg-amber-100 hover:bg-amber-200 text-amber-900 transition"
                      >
                        <RefreshCw className="w-3 h-3" />
                      </button>
                    </div>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
