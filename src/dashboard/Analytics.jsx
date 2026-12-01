import React from 'react';
import { BarChart3 } from 'lucide-react';

export default function Analytics() {
  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
      <div className="flex items-center gap-2">
        <BarChart3 className="w-5 h-5 text-amber-800" />
        <h2 className="text-lg font-bold text-stone-950">Consommation Data & Heures de Pointe</h2>
      </div>
      <p className="text-xs text-stone-500">
        Analyse de la bande passante par ligne de transport (06h-09h / 16h-20h) et par faculté.
      </p>
      <div className="grid sm:grid-cols-3 gap-4 pt-2">
        <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
          <p className="text-xs text-stone-500">Heure de pointe (Transport)</p>
          <p className="text-xl font-bold text-stone-950 mt-1">17h00 – 19h30</p>
        </div>
        <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
          <p className="text-xs text-stone-500">Durée moyenne / session</p>
          <p className="text-xl font-bold text-stone-950 mt-1">38 minutes</p>
        </div>
        <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
          <p className="text-xs text-stone-500">Taux de reconnexion</p>
          <p className="text-xl font-bold text-emerald-700 mt-1">64%</p>
        </div>
      </div>
    </div>
  );
}
