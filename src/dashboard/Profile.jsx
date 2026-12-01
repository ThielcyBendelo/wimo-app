import React from 'react';
import { ShieldCheck } from 'lucide-react';

export default function Profile() {
  return (
    <div className="bg-white p-6 rounded-2xl border border-stone-200 max-w-xl space-y-4">
      <div className="flex items-center gap-2">
        <ShieldCheck className="w-5 h-5 text-emerald-600" />
        <h2 className="text-lg font-bold text-stone-950">Sécurité & Paramètres RADIUS</h2>
      </div>
      <div className="space-y-3 text-xs">
        <div>
          <label className="block font-semibold text-stone-600 mb-1">Secret partagé FreeRADIUS (NAS Secret)</label>
          <input type="password" readOnly value="************************" className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300" />
        </div>
        <div>
          <label className="block font-semibold text-stone-600 mb-1">Réseau VPN Tailscale</label>
          <input type="text" readOnly value="wimo-rdc-mesh.ts.net (Connecté)" className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 text-emerald-700 font-semibold" />
        </div>
      </div>
    </div>
  );
}
