import React, { useState } from 'react';
import {
  ShieldAlert,
  Smartphone,
  Search,
  Download,
  UserCheck,
  GraduationCap,
  Bus,
  Building2,
  ShieldCheck,
} from 'lucide-react';
import { toast } from 'react-toastify';

export default function Subscribers() {
  const [search, setSearch] = useState('');
  const [sectorFilter, setSectorFilter] = useState('ALL'); // ALL | TRANSPORT | EDUCATION | INSTITUTION

  const [sessions, setSessions] = useState([
    {
      id: 'SES-901',
      phone: '+243 81 452 9011',
      identity: 'Passager Mobile Money',
      sector: 'TRANSPORT',
      mac: 'A4:83:E7:19:2B:01',
      site: 'TAXI_KIN_042',
      plan: 'Pass Trajet 45m',
      remaining: '32 min',
    },
    {
      id: 'SES-902',
      phone: '+243 99 104 8832',
      identity: 'Matricule : UNIKIN-2026-4410',
      sector: 'EDUCATION',
      mac: '3C:22:FB:88:10:4D',
      site: 'UNIKIN_SCI_01',
      plan: 'Pass Étudiant 24h',
      remaining: '18h 15m',
    },
    {
      id: 'SES-903',
      phone: '+243 85 771 2049',
      identity: 'Passager Roaming 24h',
      sector: 'TRANSPORT',
      mac: 'F0:18:98:44:C1:9A',
      site: 'TRANSCO_L12_09',
      plan: 'Pass Roaming 24h',
      remaining: '14h 10m',
    },
    {
      id: 'SES-904',
      phone: '+243 82 610 3300',
      identity: 'Jean-Marc Kabongo (Hôte: Dir. IT)',
      sector: 'INSTITUTION',
      mac: '78:4F:43:91:0E:22',
      site: 'INST_GOMBE_03',
      plan: 'Badge Visiteur 4h',
      remaining: '3h 25m',
    },
  ]);

  const handleDisconnect = (id, phone) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    toast.warning(`Session RADIUS coupée immédiatement pour ${phone}`);
  };

  const filtered = sessions.filter((s) => {
    const matchesSector = sectorFilter === 'ALL' || s.sector === sectorFilter;
    const q = search.toLowerCase().trim();
    const matchesQuery =
      !q ||
      s.phone.toLowerCase().includes(q) ||
      s.site.toLowerCase().includes(q) ||
      s.mac.toLowerCase().includes(q) ||
      s.identity.toLowerCase().includes(q);
    return matchesSector && matchesQuery;
  });

  const getSectorBadge = (sector) => {
    if (sector === 'EDUCATION') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-blue-50 text-blue-800 border border-blue-200 text-[10px] font-bold">
          <GraduationCap className="w-3 h-3" /> ÉTUDIANT
        </span>
      );
    }
    if (sector === 'INSTITUTION') {
      return (
        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-50 text-amber-900 border border-amber-200 text-[10px] font-bold">
          <Building2 className="w-3 h-3" /> VISITEUR
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-stone-100 text-stone-700 border border-stone-200 text-[10px] font-bold">
        <Bus className="w-3 h-3" /> TRANSPORT
      </span>
    );
  };

  return (
    <div className="space-y-5">
      {/* En-tête + Export légal */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-stone-950">
            Usagers Wi-Fi & Journaux de Conformité
          </h2>
          <p className="text-xs text-stone-500">
            Traçabilité téléphone / MAC / matricule / registre visiteurs et contrôle d’accès en direct
          </p>
        </div>

        <button
          type="button"
          onClick={() => toast.success('Journal de conformité télécoms RDC exporté (CSV) !')}
          className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white hover:bg-stone-50 border border-stone-200 text-stone-800 text-xs font-semibold transition self-start sm:self-auto"
        >
          <Download className="w-3.5 h-3.5 text-amber-800" /> Exporter le registre
        </button>
      </div>

      {/* Barre de filtres & recherche */}
      <div className="bg-white p-4 rounded-2xl border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'ALL', label: `Actifs (${sessions.length})` },
            { id: 'TRANSPORT', label: 'Passagers' },
            { id: 'EDUCATION', label: 'Étudiants' },
            { id: 'INSTITUTION', label: 'Visiteurs Entreprise' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSectorFilter(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                sectorFilter === tab.id
                  ? 'bg-stone-950 !text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
          <input
            type="text"
            style={{ fontSize: '16px' }}
            placeholder="Rechercher +243, MAC, nom ou NAS..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-stone-50 border border-stone-300 text-xs focus:outline-none focus:border-amber-800"
          />
        </div>
      </div>

      {/* Tableau des sessions actives */}
      <div className="bg-white rounded-2xl border border-stone-200 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-stone-50 border-b border-stone-200 text-[11px] uppercase text-stone-500">
              <th className="py-3 px-4">Téléphone & Identité</th>
              <th className="py-3 px-4">Profil</th>
              <th className="py-3 px-4">Adresse MAC</th>
              <th className="py-3 px-4">Borne / Véhicule</th>
              <th className="py-3 px-4">Forfait</th>
              <th className="py-3 px-4">Temps restant</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 text-xs">
            {filtered.map((s) => (
              <tr key={s.id} className="hover:bg-stone-50 transition">
                <td className="py-3.5 px-4">
                  <div className="font-semibold text-stone-900 flex items-center gap-1.5">
                    <Smartphone className="w-3.5 h-3.5 text-amber-800 shrink-0" />
                    <span>{s.phone}</span>
                  </div>
                  <p className="text-[11px] text-stone-500 mt-0.5 pl-5">{s.identity}</p>
                </td>
                <td className="py-3.5 px-4">{getSectorBadge(s.sector)}</td>
                <td className="py-3.5 px-4 font-mono text-stone-600">{s.mac}</td>
                <td className="py-3.5 px-4 font-mono font-medium text-stone-800">{s.site}</td>
                <td className="py-3.5 px-4 text-stone-700">{s.plan}</td>
                <td className="py-3.5 px-4 font-semibold text-emerald-700">{s.remaining}</td>
                <td className="py-3.5 px-4 text-right">
                  <button
                    type="button"
                    onClick={() => handleDisconnect(s.id, s.phone)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 font-semibold text-[11px] transition"
                  >
                    <ShieldAlert className="w-3.5 h-3.5" /> Couper
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Note de conformité */}
      <div className="flex items-center gap-2 text-[11px] text-stone-500 px-1">
        <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0" />
        <span>
          Journaux chiffrés conservés conformément aux obligations réglementaires des télécommunications en RDC.
        </span>
      </div>
    </div>
  );
}
