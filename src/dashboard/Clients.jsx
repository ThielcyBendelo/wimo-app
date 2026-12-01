import React, { useState } from 'react';
import { Plus, QrCode, Building2, Bus, GraduationCap } from 'lucide-react';
import { toast } from 'react-toastify';

export default function Clients() {
  const [partners, setPartners] = useState([
    { id: 1, name: 'Flotte Express Kinshasa', type: 'TRANSPORT', units: 25, share: '20%', nasSample: 'TAXI_KIN_042' },
    { id: 2, name: 'Université de Kinshasa (UNIKIN)', type: 'EDUCATION', units: 18, share: '15%', nasSample: 'UNIKIN_SCI_01' },
    { id: 3, name: 'Hôtel de Ville - Guichets', type: 'INSTITUTION', units: 6, share: '10%', nasSample: 'INST_GOMBE_03' },
  ]);

  const handleCopyQrUrl = (nas) => {
    const url = `${window.location.origin}/connect?nas=${nas}`;
    navigator.clipboard.writeText(url);
    toast.success(`Lien QR Code copié : ${url}`);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-stone-950">Partenaires & Flottes équipées</h2>
          <p className="text-xs text-stone-500">Gérez les organisations et générez les QR Codes de connexion</p>
        </div>
        <button
          onClick={() => toast.info('Utilisez le formulaire /partenaires ou votre API POST /organizations')}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-stone-950 text-white text-xs font-semibold hover:bg-stone-800"
        >
          <Plus className="w-4 h-4 text-amber-400" /> Nouveau Partenaire
        </button>
      </div>

      <div className="grid md:grid-cols-3 gap-5">
        {partners.map((p) => (
          <div key={p.id} className="bg-white p-5 rounded-2xl border border-stone-200 flex flex-col justify-between space-y-4">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="px-2.5 py-1 rounded-lg bg-amber-900/10 text-amber-900 text-[10px] font-bold">
                  {p.type}
                </span>
                <span className="text-xs font-bold text-stone-600">Com. {p.share}</span>
              </div>
              <h3 className="font-bold text-stone-950 text-base">{p.name}</h3>
              <p className="text-xs text-stone-500 mt-1">{p.units} boîtiers actifs sur le réseau</p>
            </div>

            <button
              onClick={() => handleCopyQrUrl(p.nasSample)}
              className="w-full py-2.5 rounded-xl bg-stone-100 hover:bg-amber-800 hover:text-white text-stone-900 text-xs font-semibold transition flex items-center justify-center gap-2"
            >
              <QrCode className="w-4 h-4" /> Copier URL QR ({p.nasSample})
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
