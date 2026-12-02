import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { QRCodeSVG } from 'qrcode.react';
import { Ticket, Printer, PlusCircle, QrCode, Bus, GraduationCap, Loader2, CheckCircle } from 'lucide-react';

const ADMIN_API_URL = import.meta.env.VITE_ADMIN_API_URL || 'http://localhost:5000/api/v1/admin';
const PORTAL_URL = import.meta.env.VITE_PORTAL_URL || window.location.origin;

export default function VoucherGenerator() {
  const [organizations, setOrganizations] = useState([]);
  const [hotspots, setHotspots] = useState([]);
  const [plans, setPlans] = useState([]);
  const [vouchers, setVouchers] = useState([]);

  const [selectedOrg, setSelectedOrg] = useState('');
  const [selectedHotspot, setSelectedHotspot] = useState('');
  const [selectedPlan, setSelectedPlan] = useState('');
  const [quantity, setQuantity] = useState(12);
  const [printMode, setPrintMode] = useState('TICKETS'); // 'TICKETS' | 'POSTER'
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios
      .get(`${ADMIN_API_URL}/vouchers/init`)
      .then((res) => {
        setOrganizations(res.data.organizations || []);
        setHotspots(res.data.hotspots || []);
        setPlans(res.data.plans || []);
        setVouchers(res.data.vouchers || []);

        if (res.data.organizations?.length > 0) setSelectedOrg(res.data.organizations[0].id);
        if (res.data.hotspots?.length > 0) setSelectedHotspot(res.data.hotspots[0].nasIdentifier);
        if (res.data.plans?.length > 0) setSelectedPlan(res.data.plans[0].id);
      })
      .catch((err) => console.error('Erreur chargement:', err));
  }, []);

  const handleGenerate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage('');
    try {
      const res = await axios.post(`${ADMIN_API_URL}/vouchers/generate`, {
        organizationId: selectedOrg,
        planId: selectedPlan,
        quantity,
      });
      setVouchers((prev) => [...res.data.vouchers, ...prev]);
      setMessage(res.data.message);
    } catch (err) {
      alert(err.response?.data?.error || 'Erreur lors de la génération');
    } finally {
      setLoading(false);
    }
  };

  const handlePrint = (mode) => {
    setPrintMode(mode);
    setTimeout(() => window.print(), 150);
  };

  const activeHotspotObj = hotspots.find((h) => h.nasIdentifier === selectedHotspot);

  return (
    <div className="p-6 max-w-6xl mx-auto space-y-8">
      {/* Barre d'outils masquée à l'impression */}
      <div className="print:hidden space-y-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl font-bold text-stone-900">Tickets Prépayés & Affiches QR Code</h1>
            <p className="text-sm text-stone-500">
              Générez des codes cash pour vos receveurs/cantines ou imprimez les affichettes à coller à bord.
            </p>
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => handlePrint('POSTER')}
              className="px-4 py-2.5 bg-stone-900 hover:bg-stone-800 !text-white text-sm font-semibold rounded-xl flex items-center gap-2"
            >
              <QrCode className="w-4 h-4 text-amber-400" /> Imprimer l’Affiche QR
            </button>
            <button
              type="button"
              onClick={() => handlePrint('TICKETS')}
              className="px-4 py-2.5 bg-amber-700 hover:bg-amber-800 !text-white text-sm font-semibold rounded-xl flex items-center gap-2"
            >
              <Printer className="w-4 h-4" /> Imprimer les Tickets
            </button>
          </div>
        </div>

        {/* Formulaire de génération */}
        <form
          onSubmit={handleGenerate}
          className="bg-white p-5 rounded-2xl border border-stone-200 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-4 items-end"
        >
          <div>
            <label className="block text-xs font-semibold text-stone-600 mb-1">Partenaire / Flotte</label>
            <select
              value={selectedOrg}
              onChange={(e) => setSelectedOrg(e.target.value)}
              className="w-full px-3 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-sm"
            >
              {organizations.map((org) => (
                <option key={org.id} value={org.id}>
                  {org.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-600 mb-1">Forfait du Ticket</label>
            <select
              value={selectedPlan}
              onChange={(e) => setSelectedPlan(e.target.value)}
              className="w-full px-3 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-sm"
            >
              {plans.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} ({p.priceCdf} FC)
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-600 mb-1">Quantité (Max 100)</label>
            <input
              type="number"
              min={1}
              max={100}
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-full px-3 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-sm"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-emerald-600 hover:bg-emerald-700 !text-white font-semibold rounded-xl text-sm flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <PlusCircle className="w-4 h-4" />}
            Générer le lot
          </button>
        </form>

        {message && (
          <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm flex items-center gap-2">
            <CheckCircle className="w-4 h-4" /> {message}
          </div>
        )}

        {/* Sélecteur de borne pour l'aperçu de l'affiche QR */}
        <div className="bg-stone-50 p-4 rounded-xl border border-stone-200 flex items-center gap-4">
          <span className="text-xs font-bold uppercase text-stone-500">Borne pour l'Affiche QR :</span>
          <select
            value={selectedHotspot}
            onChange={(e) => setSelectedHotspot(e.target.value)}
            className="px-3 py-1.5 bg-white border border-stone-300 rounded-lg text-sm font-medium"
          >
            {hotspots.map((h) => (
              <option key={h.id} value={h.nasIdentifier}>
                {h.nasIdentifier} — {h.locationName}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* ZONE IMPRIMABLE 1 : AFFICHETTE QR CODE (POUR VITRE DE BUS/TAXI OU MUR D'AUDITOIRE) */}
      <div className={`${printMode === 'POSTER' ? 'block' : 'hidden'} print:block`}>
        <div className="max-w-md mx-auto border-4 border-stone-900 rounded-3xl p-8 text-center bg-white space-y-6">
          <div className="bg-stone-900 text-white py-3 px-6 rounded-2xl inline-flex items-center gap-2 font-bold text-lg">
            {activeHotspotObj?.organization?.type === 'EDUCATION' ? <GraduationCap /> : <Bus />}
            WI-FI HAUT DÉBIT À BORD
          </div>

          <div>
            <h2 className="text-2xl font-black text-stone-900 uppercase">
              {activeHotspotObj?.organization?.name || 'WIMO RDC'}
            </h2>
            <p className="text-sm text-stone-600 font-medium mt-1">
              {activeHotspotObj?.locationName || selectedHotspot}
            </p>
          </div>

          <div className="p-5 bg-stone-50 border-2 border-dashed border-stone-300 rounded-2xl inline-block">
            <QRCodeSVG value={`${PORTAL_URL}/connect?nas=${selectedHotspot}`} size={220} />
          </div>

          <div className="text-left bg-amber-50 p-4 rounded-2xl border border-amber-200 space-y-1.5 text-sm text-stone-800">
            <p className="font-bold text-amber-900">Comment se connecter en 15 secondes :</p>
            <p>1. Activez le Wi-Fi et connectez-vous à <strong>WIMO-WIFI</strong></p>
            <p>2. Scannez ce <strong>Code QR</strong> avec votre téléphone</p>
            <p>3. Choisissez votre pass (M-Pesa, Airtel, Orange ou Ticket)</p>
          </div>

          <p className="text-xs font-mono text-stone-400">ID Borne : {selectedHotspot}</p>
        </div>
      </div>

      {/* ZONE IMPRIMABLE 2 : PLANCHE DE TICKETS PRÉPAYÉS (VOUCHERS) */}
      <div className={`${printMode === 'TICKETS' ? 'block' : 'hidden print:hidden'}`}>
        <h2 className="text-sm font-bold uppercase tracking-wider text-stone-500 mb-3 print:hidden">
          Tickets générés ({vouchers.length})
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {vouchers.map((v) => (
            <div
              key={v.id}
              className={`p-3.5 rounded-xl border-2 border-dashed flex flex-col justify-between ${
                v.isUsed ? 'border-stone-200 bg-stone-50 opacity-50' : 'border-stone-400 bg-white'
              }`}
            >
              <div className="flex items-center justify-between text-[10px] font-bold text-stone-500 uppercase">
                <span>WIMO WI-FI</span>
                <span>{v.isUsed ? 'UTILISÉ' : `${v.plan?.priceCdf} FC`}</span>
              </div>
              <div className="my-2 text-center">
                <p className="font-mono font-black text-base tracking-wider text-stone-900">{v.code}</p>
                <p className="text-[11px] text-stone-600 font-medium">{v.plan?.name}</p>
              </div>
              <div className="text-[9px] text-center text-stone-400 border-t border-stone-100 pt-1">
                {v.organization?.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
