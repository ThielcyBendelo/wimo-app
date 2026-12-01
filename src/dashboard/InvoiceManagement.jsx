import React from 'react';
import { FileText, Download } from 'lucide-react';

export default function InvoiceManagement() {
  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
      <h2 className="text-lg font-bold text-stone-950">Facturation B2B & Contrats Campus</h2>
      <p className="text-xs text-stone-500">Historique des factures d'installation et de maintenance pour les universités et institutions.</p>
      <div className="p-4 rounded-xl bg-stone-50 border border-stone-200 flex items-center justify-between text-xs">
        <div className="flex items-center gap-3">
          <FileText className="w-5 h-5 text-amber-800" />
          <div>
            <p className="font-bold text-stone-900">FAC-2026-001 • Déploiement Campus UNIKIN</p>
            <p className="text-stone-500">Payée • 2 400 USD</p>
          </div>
        </div>
        <button className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-stone-300 font-semibold hover:bg-stone-100">
          <Download className="w-3.5 h-3.5" /> PDF
        </button>
      </div>
    </div>
  );
}
