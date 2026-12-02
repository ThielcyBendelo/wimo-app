import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Wifi,
  Users,
  Wallet,
  Router,
  BatteryCharging,
  BatteryWarning,
  MapPin,
  ArrowUpRight,
  Search,
  QrCode,
  Ticket,
  AlertTriangle,
  RefreshCw,
} from 'lucide-react';

export default function AdminHome() {
  const [sectorFilter, setSectorFilter] = useState('ALL'); // ALL | TRANSPORT | EDUCATION | INSTITUTION
  const [searchQuery, setSearchQuery] = useState('');
  const [refreshing, setRefreshing] = useState(false);

  const kpis = [
    { label: 'Boîtiers en ligne', value: '48 / 52', sub: '92.3% disponibles', icon: Router },
    { label: 'Usagers connectés', value: '1 284', sub: '+18% aujourd’hui', icon: Users },
    { label: 'Revenus du jour', value: '845 500 FC', sub: 'Mobile Money (CDF)', icon: Wallet },
    { label: 'Trafic Data 24h', value: '312.4 Go', sub: 'Débit moyen 6.4 Mbps', icon: Wifi },
  ];

  const hotspots = [
    {
      nas: 'TAXI_KIN_042',
      site: 'Taxi-Bus #042 • Ligne Gombe - Victoire',
      type: 'TRANSPORT',
      users: 14,
      battery: 88,
      powerSource: 'Batterie',
      status: 'ONLINE',
    },
    {
      nas: 'UNIKIN_SCI_01',
      site: 'UNIKIN • Faculté des Sciences',
      type: 'EDUCATION',
      users: 215,
      battery: 100,
      powerSource: 'Secteur',
      status: 'ONLINE',
    },
    {
      nas: 'TRANSCO_L12_09',
      site: 'Bus Transco #1209 • Bd du 30 Juin',
      type: 'TRANSPORT',
      users: 38,
      battery: 74,
      powerSource: 'Batterie',
      status: 'ONLINE',
    },
    {
      nas: 'INST_GOMBE_03',
      site: 'Ministère • Hall Visiteurs',
      type: 'INSTITUTION',
      users: 0,
      battery: 12,
      powerSource: 'Batterie',
      status: 'OFFLINE',
    },
    {
      nas: 'CORP_BANQUE_01',
      site: 'Siège Social Gombe • Espace Clients',
      type: 'INSTITUTION',
      users: 29,
      battery: 100,
      powerSource: 'Secteur',
      status: 'ONLINE',
    },
  ];

  // Filtrage combiné par secteur et par recherche texte
  const filteredHotspots = hotspots.filter((h) => {
    const matchesSector = sectorFilter === 'ALL' || h.type === sectorFilter;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q || h.nas.toLowerCase().includes(q) || h.site.toLowerCase().includes(q);
    return matchesSector && matchesSearch;
  });

  const handleRefresh = () => {
    setRefreshing(true);
    setTimeout(() => setRefreshing(false), 500);
  };

  return (
    <div className="space-y-6">
      {/* Barre d'actions rapides en haut du dashboard */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-white p-4 rounded-2xl border border-stone-200">
        <div className="flex items-center gap-2.5 text-xs text-amber-950 bg-amber-50 border border-amber-200 px-3 py-2 rounded-xl">
          <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
          <span>
            <strong>1 alerte terrain :</strong> Borne <code>INST_GOMBE_03</code> hors ligne (batterie 12%).
          </span>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <Link
            to="/dashboard/vouchers"
            className="px-3.5 py-2 rounded-xl bg-amber-800 hover:bg-amber-900 !text-white text-xs font-semibold flex items-center gap-1.5 transition shadow-2xs"
          >
            <Ticket className="w-3.5 h-3.5" />
            <span className="!text-white">Générer Tickets</span>
          </Link>
          <button
            type="button"
            onClick={handleRefresh}
            className="px-3 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold flex items-center gap-1.5 transition"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${refreshing ? 'animate-spin' : ''}`} />
            <span>Actualiser</span>
          </button>
        </div>
      </div>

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
        <div className="p-5 border-b border-stone-200 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-bold text-stone-950">
                État en temps réel des bornes & véhicules
              </h2>
              <p className="text-xs text-stone-500">
                Supervision via tunnel chiffré Tailscale / FreeRADIUS
              </p>
            </div>

            {/* Recherche rapide d'une borne ou d'un véhicule */}
            <div className="relative w-full sm:w-64">
              <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
              <input
                type="text"
                style={{ fontSize: '16px' }}
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Rechercher NAS ou site..."
                className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:border-amber-800"
              />
            </div>
          </div>

          {/* Onglets de filtre par secteur */}
          <div className="flex flex-wrap gap-2">
            {[
              { id: 'ALL', label: 'Tous les sites' },
              { id: 'TRANSPORT', label: 'Transports & Taxis' },
              { id: 'EDUCATION', label: 'Écoles & Universités' },
              { id: 'INSTITUTION', label: 'Institutions & Entreprises' },
            ].map((tab) => {
              const active = sectorFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setSectorFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    active
                      ? 'bg-stone-950 !text-white'
                      : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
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
                <th className="py-3 px-4 text-right">Portail</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 text-xs">
              {filteredHotspots.map((h) => {
                const isLowBattery = h.powerSource === 'Batterie' && h.battery <= 20;
                return (
                  <tr key={h.nas} className="hover:bg-stone-50/80 transition">
                    <td className="py-3.5 px-4 font-mono font-semibold text-stone-900">{h.nas}</td>
                    <td className="py-3.5 px-4 font-medium text-stone-800">
                      <div className="flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-amber-800 shrink-0" />
                        <span>{h.site}</span>
                      </div>
                    </td>
                    <td className="py-3.5 px-4">
                      <span className="px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 font-semibold text-[10px]">
                        {h.type}
                      </span>
                    </td>
                    <td className="py-3.5 px-4 font-bold text-stone-900">{h.users}</td>
                    <td className="py-3.5 px-4">
                      <span
                        className={`inline-flex items-center gap-1 font-medium ${
                          isLowBattery ? 'text-red-600 font-bold' : 'text-stone-600'
                        }`}
                      >
                        {isLowBattery ? (
                          <BatteryWarning className="w-3.5 h-3.5 text-red-600" />
                        ) : (
                          <BatteryCharging className="w-3.5 h-3.5 text-amber-700" />
                        )}
                        {h.powerSource === 'Secteur' ? 'Secteur (220V)' : `${h.battery}%`}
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
                    <td className="py-3.5 px-4 text-right">
                      <Link
                        to={`/connect?nas=${h.nas}`}
                        title="Ouvrir le portail captif de cette borne"
                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-stone-100 hover:bg-amber-100 text-stone-800 hover:text-amber-900 font-semibold text-[11px] transition"
                      >
                        <QrCode className="w-3.5 h-3.5" /> QR
                      </Link>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
