import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import {
  Plus,
  QrCode,
  Building2,
  Bus,
  GraduationCap,
  Search,
  Copy,
  ExternalLink,
  X,
  CheckCircle2,
  MapPin,
} from 'lucide-react';
import { toast } from 'react-toastify';

export default function Clients() {
  const [partners, setPartners] = useState([
    {
      id: 1,
      name: 'Flotte Express Kinshasa',
      type: 'TRANSPORT',
      city: 'Kinshasa',
      units: 25,
      share: '20%',
      nasSample: 'TAXI_KIN_042',
    },
    {
      id: 2,
      name: 'Université de Kinshasa (UNIKIN)',
      type: 'EDUCATION',
      city: 'Kinshasa',
      units: 18,
      share: '15%',
      nasSample: 'UNIKIN_SCI_01',
    },
    {
      id: 3,
      name: 'Hôtel de Ville - Guichets',
      type: 'INSTITUTION',
      city: 'Kinshasa',
      units: 6,
      share: '10%',
      nasSample: 'INST_GOMBE_03',
    },
  ]);

  const [filterType, setFilterType] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [qrPreviewPartner, setQrPreviewPartner] = useState(null);

  const [newPartner, setNewPartner] = useState({
    name: '',
    type: 'TRANSPORT',
    city: 'Kinshasa',
    units: 1,
    share: '20%',
    nasSample: '',
  });

  const handleCopyQrUrl = (nas) => {
    const url = `${window.location.origin}/connect?nas=${nas}`;
    navigator.clipboard.writeText(url);
    toast.success(`Lien QR Code copié : ${url}`);
  };

  const handleCreatePartner = (e) => {
    e.preventDefault();
    const generatedNas =
      newPartner.nasSample.trim().toUpperCase() ||
      `${newPartner.type.slice(0, 4)}_${newPartner.city.slice(0, 3).toUpperCase()}_${Math.floor(10 + Math.random() * 89)}`;

    const created = {
      id: Date.now(),
      name: newPartner.name,
      type: newPartner.type,
      city: newPartner.city,
      units: Number(newPartner.units) || 1,
      share: newPartner.share,
      nasSample: generatedNas,
    };

    setPartners([created, ...partners]);
    setShowAddModal(false);
    setNewPartner({ name: '', type: 'TRANSPORT', city: 'Kinshasa', units: 1, share: '20%', nasSample: '' });
    toast.success(`Partenaire « ${created.name} » ajouté avec succès !`);
  };

  const filteredPartners = partners.filter((p) => {
    const matchesType = filterType === 'ALL' || p.type === filterType;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q || p.name.toLowerCase().includes(q) || p.nasSample.toLowerCase().includes(q);
    return matchesType && matchesSearch;
  });

  const getSectorIcon = (type) => {
    if (type === 'EDUCATION') return GraduationCap;
    if (type === 'INSTITUTION') return Building2;
    return Bus;
  };

  return (
    <div className="space-y-6">
      {/* En-tête + Bouton Nouveau Partenaire */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-lg font-bold text-stone-950">Partenaires & Flottes équipées</h2>
          <p className="text-xs text-stone-500">
            Gérez les organisations, commissions et QR Codes de connexion en RDC
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowAddModal(true)}
          className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-stone-950 !text-white text-xs font-semibold hover:bg-stone-800 transition shadow-sm"
        >
          <Plus className="w-4 h-4 text-amber-400" />
          <span className="!text-white">Nouveau Partenaire</span>
        </button>
      </div>

      {/* Barre de recherche et filtres */}
      <div className="bg-white p-4 rounded-2xl border border-stone-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {[
            { id: 'ALL', label: `Tous (${partners.length})` },
            { id: 'TRANSPORT', label: 'Transports & Taxis' },
            { id: 'EDUCATION', label: 'Écoles & Universités' },
            { id: 'INSTITUTION', label: 'Institutions' },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilterType(tab.id)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                filterType === tab.id
                  ? 'bg-stone-950 !text-white'
                  : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-64">
          <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
          <input
            type="text"
            style={{ fontSize: '16px' }}
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Rechercher partenaire ou NAS..."
            className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:border-amber-800"
          />
        </div>
      </div>

      {/* Grille des cartes Partenaires */}
      <div className="grid md:grid-cols-3 gap-5">
        {filteredPartners.map((p) => {
          const SectorIcon = getSectorIcon(p.type);
          return (
            <div
              key={p.id}
              className="bg-white p-5 rounded-2xl border border-stone-200 hover:border-amber-800/40 transition flex flex-col justify-between space-y-4 shadow-2xs"
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-900/10 text-amber-900 text-[10px] font-bold">
                    <SectorIcon className="w-3.5 h-3.5" /> {p.type}
                  </span>
                  <span className="text-xs font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-200">
                    Com. {p.share}
                  </span>
                </div>

                <h3 className="font-bold text-stone-950 text-base">{p.name}</h3>
                <p className="text-xs text-stone-500 mt-1 flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5 text-amber-800" /> {p.city} • {p.units} boîtiers actifs
                </p>
                <p className="text-[11px] font-mono text-stone-400 mt-2">NAS : {p.nasSample}</p>
              </div>

              <div className="pt-2 border-t border-stone-100 grid grid-cols-5 gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyQrUrl(p.nasSample)}
                  className="col-span-4 py-2.5 px-3 rounded-xl bg-stone-100 hover:bg-amber-800 hover:!text-white text-stone-900 text-xs font-semibold transition flex items-center justify-center gap-1.5"
                >
                  <Copy className="w-3.5 h-3.5" /> Copier URL ({p.nasSample})
                </button>
                <button
                  type="button"
                  onClick={() => setQrPreviewPartner(p)}
                  title="Afficher le QR Code"
                  className="col-span-1 py-2.5 rounded-xl bg-stone-950 hover:bg-stone-800 !text-amber-400 flex items-center justify-center transition"
                >
                  <QrCode className="w-4 h-4" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* MODALE 1 : AJOUTER UN NOUVEAU PARTENAIRE */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-stone-200 shadow-2xl space-y-4 relative">
            <button
              type="button"
              onClick={() => setShowAddModal(false)}
              className="absolute right-4 top-4 p-1.5 rounded-full hover:bg-stone-100 text-stone-500"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <h3 className="text-lg font-bold text-stone-950">Enregistrer un Partenaire</h3>
              <p className="text-xs text-stone-500">Créez une organisation et son identifiant de borne</p>
            </div>

            <form onSubmit={handleCreatePartner} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  Nom de l’organisation *
                </label>
                <input
                  type="text"
                  required
                  style={{ fontSize: '16px' }}
                  value={newPartner.name}
                  onChange={(e) => setNewPartner({ ...newPartner, name: e.target.value })}
                  placeholder="Ex: Transco Ligne 15 / Collège Boboto"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">Secteur</label>
                  <select
                    value={newPartner.type}
                    onChange={(e) => setNewPartner({ ...newPartner, type: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm"
                  >
                    <option value="TRANSPORT">TRANSPORT</option>
                    <option value="EDUCATION">EDUCATION</option>
                    <option value="INSTITUTION">INSTITUTION</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">Ville</label>
                  <input
                    type="text"
                    required
                    style={{ fontSize: '16px' }}
                    value={newPartner.city}
                    onChange={(e) => setNewPartner({ ...newPartner, city: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">Nb Boîtiers</label>
                  <input
                    type="number"
                    min={1}
                    style={{ fontSize: '16px' }}
                    value={newPartner.units}
                    onChange={(e) => setNewPartner({ ...newPartner, units: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">
                    Commission (%)
                  </label>
                  <select
                    value={newPartner.share}
                    onChange={(e) => setNewPartner({ ...newPartner, share: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm"
                  >
                    <option value="10%">10%</option>
                    <option value="15%">15%</option>
                    <option value="20%">20%</option>
                    <option value="25%">25%</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  Identifiant NAS principal (optionnel)
                </label>
                <input
                  type="text"
                  style={{ fontSize: '16px' }}
                  value={newPartner.nasSample}
                  onChange={(e) => setNewPartner({ ...newPartner, nasSample: e.target.value })}
                  placeholder="Ex: BUS_KIN_105 (auto-généré si vide)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm font-mono uppercase"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-stone-950 hover:bg-stone-800 !text-white font-semibold text-sm flex items-center justify-center gap-2 transition"
              >
                <CheckCircle2 className="w-4 h-4 text-amber-400" />
                <span className="!text-white">Enregistrer le partenaire</span>
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODALE 2 : APERÇU RAPIDE DU QR CODE DU PARTENAIRE */}
      {qrPreviewPartner && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl p-6 max-w-xs w-full text-center relative shadow-2xl space-y-4">
            <button
              type="button"
              onClick={() => setQrPreviewPartner(null)}
              className="absolute right-3.5 top-3.5 p-1.5 rounded-full hover:bg-stone-100 text-stone-500"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800">
                QR Code Portail Captif
              </span>
              <h3 className="font-bold text-base text-stone-950 mt-0.5">{qrPreviewPartner.name}</h3>
              <p className="text-xs font-mono text-stone-500">{qrPreviewPartner.nasSample}</p>
            </div>

            <div className="p-4 bg-stone-50 border border-stone-200 rounded-2xl inline-block">
              <QRCodeSVG
                value={`${window.location.origin}/connect?nas=${qrPreviewPartner.nasSample}`}
                size={180}
              />
            </div>

            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => handleCopyQrUrl(qrPreviewPartner.nasSample)}
                className="flex-1 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-900 font-semibold text-xs flex items-center justify-center gap-1.5"
              >
                <Copy className="w-3.5 h-3.5" /> Copier lien
              </button>
              <Link
                to={`/connect?nas=${qrPreviewPartner.nasSample}`}
                className="flex-1 py-2.5 rounded-xl bg-stone-950 !text-white font-semibold text-xs flex items-center justify-center gap-1.5"
              >
                <ExternalLink className="w-3.5 h-3.5 text-amber-400" /> Tester
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
