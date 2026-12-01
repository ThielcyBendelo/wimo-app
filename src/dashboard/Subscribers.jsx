import React, { useState } from 'react';
import { ShieldAlert, Smartphone, Search } from 'lucide-react';
import { toast } from 'react-toastify';

export default function Subscribers() {
  const [search, setSearch] = useState('');
  const [sessions, setSessions] = useState([
    { id: 'SES-901', phone: '+243 81 452 9011', mac: 'A4:83:E7:19:2B:01', site: 'TAXI_KIN_042', plan: 'Pass Trajet 45m', remaining: '32 min' },
    { id: 'SES-902', phone: '+243 99 104 8832', mac: '3C:22:FB:88:10:4D', site: 'UNIKIN_SCI_01', plan: 'Pass Étudiant 24h', remaining: '18h 15m' },
    { id: 'SES-903', phone: '+243 85 771 2049', mac: 'F0:18:98:44:C1:9A', site: 'TRANSCO_L12_09', plan: 'Gratuit Sponsorisé', remaining: '11 min' },
  ]);

  const handleDisconnect = (id, phone) => {
    setSessions(sessions.filter((s) => s.id !== id));
    toast.warning(`Session RADIUS coupée pour ${phone}`);
  };

  const filtered = sessions.filter((s) => s.phone.includes(search) || s.site.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-stone-950">Usagers Wi-Fi & Journaux de Conformité</h2>
          <p className="text-xs text-stone-500">Traçabilité téléphone / adresse MAC et contrôle d'accès en direct</p>
        </div>
        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
          <input
            type="text"
            placeholder="Rechercher +243 ou NAS..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2 rounded-xl bg-white border border-stone-300 text-xs focus:outline-none focus:border-amber-800"
          />
        </div>
      </div>

      <div className="bg-white rounded-2xl border border-stone-200 overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-stone-50 border-b border-stone-200 text-[11px] uppercase text-stone-500">
              <th className="py-3 px-4">Téléphone Vérifié</th>
              <th className="py-3 px-4">Adresse MAC</th>
              <th className="py-3 px-4">Borne / Véhicule</th>
              <th className="py-3 px-4">Forfait</th>
              <th className="py-3 px-4">Temps restant</th>
              <th className="py-3 px-4 text-right">Action</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 text-xs">
            {filtered.map((s) => (
              <tr key={s.id} className="hover:bg-stone-50">
                <td className="py-3.5 px-4 font-semibold flex items-center gap-1.5">
                  <Smartphone className="w-3.5 h-3.5 text-amber-800" /> {s.phone}
                </td>
                <td className="py-3.5 px-4 font-mono text-stone-600">{s.mac}</td>
                <td className="py-3.5 px-4 font-mono">{s.site}</td>
                <td className="py-3.5 px-4">{s.plan}</td>
                <td className="py-3.5 px-4 font-semibold text-emerald-700">{s.remaining}</td>
                <td className="py-3.5 px-4 text-right">
                  <button
                    onClick={() => handleDisconnect(s.id, s.phone)}
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg bg-red-50 hover:bg-red-100 text-red-700 font-semibold text-[11px]"
                  >
                    <ShieldAlert className="w-3.5 h-3.5" /> Couper
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
