import React, { useState } from 'react';
import {
  BarChart3,
  Clock,
  Repeat,
  Database,
  Bus,
  GraduationCap,
  Building2,
  TrendingUp,
  Download,
} from 'lucide-react';
import { toast } from 'react-toastify';

export default function Analytics() {
  const [period, setPeriod] = useState('TODAY'); // TODAY | WEEK | MONTH

  // Données dynamiques selon la période sélectionnée
  const statsByPeriod = {
    TODAY: {
      peakHour: '17h00 – 19h30',
      avgDuration: '38 minutes',
      reconnectRate: '64%',
      totalData: '312.4 Go',
      hourlyTraffic: [
        { hour: '06h', gb: 28, pct: 45 },
        { hour: '08h', gb: 54, pct: 85 },
        { hour: '10h', gb: 32, pct: 50 },
        { hour: '12h', gb: 46, pct: 72 },
        { hour: '14h', gb: 38, pct: 60 },
        { hour: '16h', gb: 58, pct: 92 },
        { hour: '18h', gb: 64, pct: 100 },
        { hour: '20h', gb: 35, pct: 55 },
      ],
    },
    WEEK: {
      peakHour: '16h30 – 19h30',
      avgDuration: '42 minutes',
      reconnectRate: '68%',
      totalData: '2.18 To',
      hourlyTraffic: [
        { hour: '06h', gb: 190, pct: 48 },
        { hour: '08h', gb: 360, pct: 88 },
        { hour: '10h', gb: 240, pct: 58 },
        { hour: '12h', gb: 310, pct: 75 },
        { hour: '14h', gb: 280, pct: 68 },
        { hour: '16h', gb: 390, pct: 95 },
        { hour: '18h', gb: 410, pct: 100 },
        { hour: '20h', gb: 220, pct: 54 },
      ],
    },
    MONTH: {
      peakHour: '17h00 – 20h00',
      avgDuration: '45 minutes',
      reconnectRate: '71%',
      totalData: '8.94 To',
      hourlyTraffic: [
        { hour: '06h', gb: 780, pct: 46 },
        { hour: '08h', gb: 1450, pct: 86 },
        { hour: '10h', gb: 980, pct: 58 },
        { hour: '12h', gb: 1290, pct: 76 },
        { hour: '14h', gb: 1150, pct: 68 },
        { hour: '16h', gb: 1590, pct: 94 },
        { hour: '18h', gb: 1690, pct: 100 },
        { hour: '20h', gb: 910, pct: 54 },
      ],
    },
  };

  const current = statsByPeriod[period];

  const sectorBreakdown = [
    {
      name: 'Transports Publics & Taxis',
      share: 54,
      volume: '168.7 Go',
      icon: Bus,
      color: 'bg-amber-600',
    },
    {
      name: 'Écoles & Universités (Campus)',
      share: 34,
      volume: '106.2 Go',
      icon: GraduationCap,
      color: 'bg-stone-900',
    },
    {
      name: 'Institutions & Entreprises',
      share: 12,
      volume: '37.5 Go',
      icon: Building2,
      color: 'bg-emerald-600',
    },
  ];

  const topSites = [
    { name: 'UNIKIN • Faculté des Sciences', users: '412 usagers', data: '78.4 Go', growth: '+22%' },
    { name: 'Bus Transco #1209 • Bd du 30 Juin', users: '198 usagers', data: '44.1 Go', growth: '+15%' },
    { name: 'Taxi-Bus #042 • Ligne Gombe - Victoire', users: '146 usagers', data: '31.8 Go', growth: '+19%' },
    { name: 'Siège Social Gombe • Espace Visiteurs', users: '89 usagers', data: '18.2 Go', growth: '+8%' },
  ];

  const handleExport = () => {
    toast.success('Rapport analytique Data WIMO exporté (CSV) !');
  };

  return (
    <div className="space-y-6">
      {/* En-tête + Sélecteur de période */}
      <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-amber-800" />
              <h2 className="text-lg font-bold text-stone-950">
                Consommation Data & Heures de Pointe
              </h2>
            </div>
            <p className="text-xs text-stone-500 mt-1">
              Analyse de la bande passante par ligne de transport (06h-09h / 16h-20h) et par campus.
            </p>
          </div>

          <div className="flex items-center gap-2 flex-wrap">
            <div className="inline-flex rounded-xl bg-stone-100 p-1 border border-stone-200">
              {[
                { id: 'TODAY', label: 'Aujourd’hui' },
                { id: 'WEEK', label: '7 jours' },
                { id: 'MONTH', label: '30 jours' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setPeriod(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                    period === tab.id
                      ? 'bg-stone-950 !text-white shadow-2xs'
                      : 'text-stone-600 hover:text-stone-950'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={handleExport}
              className="px-3 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-800 text-xs font-semibold flex items-center gap-1.5 transition"
            >
              <Download className="w-3.5 h-3.5" /> Exporter
            </button>
          </div>
        </div>

        {/* Cartes KPIs Data */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 pt-1">
          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
            <p className="text-xs text-stone-500 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-amber-800" /> Heure de pointe (Transport)
            </p>
            <p className="text-xl font-bold text-stone-950 mt-1">{current.peakHour}</p>
          </div>

          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
            <p className="text-xs text-stone-500 flex items-center gap-1.5">
              <BarChart3 className="w-3.5 h-3.5 text-amber-800" /> Durée moyenne / session
            </p>
            <p className="text-xl font-bold text-stone-950 mt-1">{current.avgDuration}</p>
          </div>

          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
            <p className="text-xs text-stone-500 flex items-center gap-1.5">
              <Repeat className="w-3.5 h-3.5 text-emerald-700" /> Taux de reconnexion (Roaming)
            </p>
            <p className="text-xl font-bold text-emerald-700 mt-1">{current.reconnectRate}</p>
          </div>

          <div className="p-4 rounded-xl bg-stone-50 border border-stone-200">
            <p className="text-xs text-stone-500 flex items-center gap-1.5">
              <Database className="w-3.5 h-3.5 text-amber-800" /> Volume Data Total
            </p>
            <p className="text-xl font-bold text-stone-950 mt-1">{current.totalData}</p>
          </div>
        </div>
      </div>

      {/* Graphique d'affluence horaire + Répartition par secteur */}
      <div className="grid lg:grid-cols-12 gap-6">
        {/* Histogramme horaire (7 colonnes) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-stone-200 flex flex-col justify-between">
          <div>
            <h3 className="text-sm font-bold text-stone-950">Courbe de trafic par tranche horaire</h3>
            <p className="text-xs text-stone-500 mt-0.5">
              Pics observés aux heures d’embouteillage à Kinshasa (08h & 18h)
            </p>
          </div>

          <div className="grid grid-cols-8 gap-2 sm:gap-3 items-end h-48 pt-8 pb-2">
            {current.hourlyTraffic.map((slot) => (
              <div key={slot.hour} className="flex flex-col items-center h-full justify-end group">
                <span className="text-[10px] font-bold text-stone-500 mb-1.5 opacity-80 group-hover:text-amber-800">
                  {slot.gb}G
                </span>
                <div className="w-full bg-stone-100 rounded-t-lg h-32 flex items-end overflow-hidden">
                  <div
                    style={{ height: `${slot.pct}%` }}
                    className={`w-full rounded-t-lg transition-all duration-500 ${
                      slot.pct >= 85 ? 'bg-amber-700' : 'bg-stone-900 group-hover:bg-amber-600'
                    }`}
                  />
                </div>
                <span className="text-[11px] font-semibold text-stone-600 mt-2">{slot.hour}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Répartition par secteur (5 colonnes) */}
        <div className="lg:col-span-5 bg-white p-6 rounded-2xl border border-stone-200 space-y-5">
          <div>
            <h3 className="text-sm font-bold text-stone-950">Répartition par secteur d’activité</h3>
            <p className="text-xs text-stone-500 mt-0.5">Part du trafic global sur le réseau WIMO</p>
          </div>

          <div className="space-y-4">
            {sectorBreakdown.map((sec) => (
              <div key={sec.name} className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-stone-800 flex items-center gap-1.5">
                    <sec.icon className="w-3.5 h-3.5 text-amber-800" /> {sec.name}
                  </span>
                  <span className="font-bold text-stone-950">
                    {sec.share}% <span className="text-stone-400 font-normal">({sec.volume})</span>
                  </span>
                </div>
                <div className="w-full h-2.5 bg-stone-100 rounded-full overflow-hidden">
                  <div
                    style={{ width: `${sec.share}%` }}
                    className={`h-full rounded-full ${sec.color}`}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

            {/* Top des véhicules & campus les plus sollicités */}
      <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-4">
        <h3 className="text-sm font-bold text-stone-950">
          Top des bornes & véhicules les plus actifs
        </h3>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {topSites.map((site) => (
            <div
              key={site.name}
              className="p-4 rounded-xl bg-[#faf9f6] border border-stone-200 flex flex-col justify-between space-y-2"
            >
              <p className="text-xs font-bold text-stone-900 leading-snug">{site.name}</p>
              <div className="flex items-center justify-between pt-2 border-t border-stone-200/70 text-[11px]">
                <span className="text-stone-500">{site.users}</span>
                <span className="font-bold text-stone-900">{site.data}</span>
                <span className="inline-flex items-center gap-0.5 text-emerald-700 font-bold">
                  <TrendingUp className="w-3 h-3" /> {site.growth}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
