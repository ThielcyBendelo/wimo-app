import React from 'react';
import { Wifi, Users, Wallet, Router, BatteryCharging, MapPin, ArrowUpRight } from 'lucide-react';

export default function AdminHome() {
  const kpis = [
    { label: 'Boîtiers en ligne', value: '48 / 52', sub: '92.3% disponibles', icon: Router },
    { label: 'Usagers connectés', value: '1 284', sub: '+18% aujourd’hui', icon: Users },
    { label: 'Revenus du jour', value: '845 500 FC', sub: 'Mobile Money (CDF)', icon: Wallet },
    { label: 'Trafic Data 24h', value: '312.4 Go', sub: 'Débit moyen 6.4 Mbps', icon: Wifi },
  ];

  const hotspots = [
    { nas: 'TAXI_KIN_042', site: 'Taxi-Bus #042 • Ligne Gombe - Victoire', type: 'TRANSPORT', users: 14, battery: '88%', status: 'ONLINE' },
    { nas: 'UNIKIN_SCI_01', site: 'UNIKIN • Faculté des Sciences', type: 'EDUCATION', users: 215, battery: 'Secteur', status: 'ONLINE' },
    { nas: 'TRANSCO_L12_09', site: 'Bus Transco #1209 • Bd du 30 Juin', type: 'TRANSPORT', users: 38, battery: '74%', status: 'ONLINE' },
    { nas: 'INST_GOMBE_03', site: 'Ministère • Hall Visiteurs', type: 'INSTITUTION', users: 0, battery: '12%', status: 'OFFLINE' },
  ];

  return (
    <div className="space-y-6">
      {/* Cartes KPIs */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {kpis.map((kpi) => (
          <div key={kpi.label} className="bg-white p-5 rounded-2xl border border-stone-200 shadow-2xs">
            <div className="flex items-center justify-between mb-3">
              <span className="text-xs font-semibold text-stone-500">{kpi.label}</span>
              <div className="w-8 h-8 rounded-lg bg-stone-950 text-amber-400 flex items-center justify-center">
                <kpi.icon className="w-4 h-4" />
              </div>
            </div>
            <p className="text-2xl font-bold text-stone-950">{kpi.value}</p>
            <p className="text-xs text-emerald-700 font-medium mt-1 flex items-center gap-1">
              <ArrowUpRight className="w-3.5 h-3.5" /> {kpi.sub}
            </p>
          </div>
        ))}
      </div>

      {/* Tableau Télémétrie des Boîtiers */}
      <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden">
        <div className="p-5 border-b border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-base font-bold text-stone-950">État en temps réel des bornes & véhicules</h2>
            <p className="text-xs text-stone-500">Supervision via tunnel chiffré Tailscale / RADIUS</p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-stone-50 border-b border-stone-200 text-[11px] uppercase tracking-wider text-stone-500">
                <th className="py-3 px-4">Identifiant NAS</th>
                <th className="py-3 px-4">Emplacement / Véhicule</th>
                <th className="py-3 px-4">Secteur</th>
                <th className="py-3 px-4">Connectés</th>
                <th className="py-3 px-4">Alimentation</th>
                <th className="py-3 px-4">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-xs">
              {hotspots.map((h) => (
                <tr key={h.nas} className="hover:bg-stone-50/80">
                  <td className="py-3.5 px-4 font-mono font-semibold text-stone-900">{h.nas}</td>
                  <td className="py-3.5 px-4 font-medium text-stone-800 flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-amber-800 shrink-0" /> {h.site}
                  </td>
                  <td className="py-3.5 px-4">
                    <span className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 font-semibold text-[10px]">
                      {h.type}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 font-bold">{h.users}</td>
                  <td className="py-3.5 px-4 text-stone-600">
                    <span className="inline-flex items-center gap-1">
                      <BatteryCharging className="w-3.5 h-3.5 text-amber-700" /> {h.battery}
                    </span>
                  </td>
                  <td className="py-3.5 px-4">
                    <span
                      className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                        h.status === 'ONLINE'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-red-50 text-red-700 border border-red-200'
                      }`}
                    >
                      {h.status === 'ONLINE' ? 'En ligne' : 'Hors ligne'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
