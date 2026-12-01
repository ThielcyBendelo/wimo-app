import React from 'react';
import { CheckCircle2, Clock } from 'lucide-react';

export default function PaymentManagement() {
  const txs = [
    { ref: 'WIMO-8A91C2', phone: '+243 81 452 9011', operator: 'MPESA', amount: '500 FC', site: 'TAXI_KIN_042', status: 'SUCCESS', date: 'Aujourd’hui, 14:22' },
    { ref: 'WIMO-7B30E4', phone: '+243 99 104 8832', operator: 'AIRTEL', amount: '2 500 FC', site: 'UNIKIN_SCI_01', status: 'SUCCESS', date: 'Aujourd’hui, 14:18' },
    { ref: 'WIMO-6C12D9', phone: '+243 89 330 1120', operator: 'ORANGE', amount: '1 000 FC', site: 'TRANSCO_L12_09', status: 'PENDING', date: 'Aujourd’hui, 14:15' },
  ];

  return (
    <div className="space-y-5">
      <div>
        <h2 className="text-lg font-bold text-stone-950">Transactions Mobile Money</h2>
        <p className="text-xs text-stone-500">Suivi en temps réel des encaissements M-Pesa, Airtel Money, Orange Money & Afrimoney</p>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-stone-50 border-b border-stone-200 text-[11px] uppercase text-stone-500">
              <th className="py-3 px-4">Référence</th>
              <th className="py-3 px-4">Client</th>
              <th className="py-3 px-4">Opérateur</th>
              <th className="py-3 px-4">Montant</th>
              <th className="py-3 px-4">Point d'accès</th>
              <th className="py-3 px-4">Statut</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 text-xs">
            {txs.map((t) => (
              <tr key={t.ref} className="hover:bg-stone-50">
                <td className="py-3.5 px-4 font-mono font-semibold">{t.ref}</td>
                <td className="py-3.5 px-4">{t.phone}</td>
                <td className="py-3.5 px-4 font-bold">{t.operator}</td>
                <td className="py-3.5 px-4 font-bold text-stone-950">{t.amount}</td>
                <td className="py-3.5 px-4 font-mono text-stone-600">{t.site}</td>
                <td className="py-3.5 px-4">
                  {t.status === 'SUCCESS' ? (
                    <span className="inline-flex items-center gap-1 text-emerald-700 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" /> Validé
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-amber-700 font-semibold">
                      <Clock className="w-3.5 h-3.5" /> En attente
                    </span>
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
