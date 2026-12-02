import React, { useState } from 'react';
import {
  ShieldCheck,
  Eye,
  EyeOff,
  Copy,
  KeyRound,
  Wifi,
  Save,
  Lock,
  CheckCircle2,
  Server,
} from 'lucide-react';
import { toast } from 'react-toastify';

export default function Profile() {
  const [showRadiusSecret, setShowRadiusSecret] = useState(false);
  const [showPawaPayKey, setShowPawaPayKey] = useState(false);

  const [radiusSecret] = useState('wimo_radius_secret_2026');
  const [pawaPayToken] = useState('pawa_live_rdc_98a7f6e5d4c3b2a1');

  const [networkConfig, setNetworkConfig] = useState({
    defaultDownMbps: '5',
    defaultUpMbps: '2',
    visitorDurationHours: '4',
    autoClientIsolation: true,
    roamingEnabled: true,
  });

  const handleCopy = (text, label) => {
    navigator.clipboard.writeText(text);
    toast.success(`${label} copié dans le presse-papiers !`);
  };

  const handleSaveSettings = (e) => {
    e.preventDefault();
    toast.success('Paramètres réseau et sécurité WIMO RDC mis à jour !');
  };

  return (
    <div className="max-w-4xl space-y-6">
      <div className="grid lg:grid-cols-12 gap-6 items-start">
        {/* COLONNE GAUCHE : SÉCURITÉ RÉSEAU & CLÉS API (7 colonnes) */}
        <div className="lg:col-span-7 bg-white p-6 rounded-2xl border border-stone-200 space-y-5">
          <div className="flex items-center justify-between border-b border-stone-100 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700">
                <ShieldCheck className="w-5 h-5" />
              </div>
              <div>
                <h2 className="text-base font-bold text-stone-950">Sécurité & Paramètres RADIUS</h2>
                <p className="text-[11px] text-stone-500">
                  Identifiants de connexion pour vos routeurs MikroTik / OpenWrt
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4 text-xs">
            {/* Secret FreeRADIUS */}
            <div>
              <label className="block font-semibold text-stone-700 mb-1.5">
                Secret partagé FreeRADIUS (NAS Secret)
              </label>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <input
                    type={showRadiusSecret ? 'text' : 'password'}
                    readOnly
                    value={radiusSecret}
                    className="w-full px-3.5 py-2.5 pr-10 rounded-xl bg-stone-50 border border-stone-300 font-mono text-stone-900"
                  />
                  <button
                    type="button"
                    onClick={() => setShowRadiusSecret(!showRadiusSecret)}
                    className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-700"
                    aria-label="Afficher ou masquer le secret"
                  >
                    {showRadiusSecret ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(radiusSecret, 'Secret FreeRADIUS')}
                  className="p-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 transition"
                  title="Copier le secret"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Réseau VPN Tailscale */}
            <div>
              <label className="block font-semibold text-stone-700 mb-1.5">
                Réseau VPN Mesh (Tailscale)
              </label>
              <div className="flex items-center gap-2">
                <input
                  type="text"
                  readOnly
                  value="wimo-rdc-mesh.ts.net (100.78.131.37 • Connecté)"
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-emerald-50/60 border border-emerald-200 text-emerald-800 font-semibold"
                />
                <button
                  type="button"
                  onClick={() => handleCopy('100.78.131.37', 'IP Serveur RADIUS')}
                  className="p-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 transition"
                  title="Copier l'IP RADIUS"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Clé API Mobile Money PawaPay */}
            <div>
              <label className="block font-semibold text-stone-700 mb-1.5">
                Token API Mobile Money (PawaPay RDC)
              </label>
              <div className="flex items-center gap-2">
                <div className="relative flex-1">
                  <input
                    type={showPawaPayKey ? 'text' : 'password'}
                    readOnly
                    value={pawaPayToken}
                    className="w-full px-3.5 py-2.5 pr-10 rounded-xl bg-stone-50 border border-stone-300 font-mono text-stone-900"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPawaPayKey(!showPawaPayKey)}
                    className="absolute right-3 top-2.5 text-stone-400 hover:text-stone-700"
                  >
                    {showPawaPayKey ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(pawaPayToken, 'Token PawaPay')}
                  className="p-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 transition"
                >
                  <Copy className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* COLONNE DROITE : PARAMÈTRES GLOBAUX DU RÉSEAU (5 colonnes) */}
        <form
          onSubmit={handleSaveSettings}
          className="lg:col-span-5 bg-white p-6 rounded-2xl border border-stone-200 space-y-4 text-xs"
        >
          <div className="flex items-center gap-2 border-b border-stone-100 pb-3">
            <Server className="w-4 h-4 text-amber-800" />
            <h3 className="text-sm font-bold text-stone-950">Politiques Wi-Fi par défaut</h3>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block font-semibold text-stone-600 mb-1">Débit Max Down (Mbps)</label>
              <input
                type="number"
                min={1}
                max={100}
                style={{ fontSize: '16px' }}
                value={networkConfig.defaultDownMbps}
                onChange={(e) =>
                  setNetworkConfig({ ...networkConfig, defaultDownMbps: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 text-sm"
              />
            </div>

            <div>
              <label className="block font-semibold text-stone-600 mb-1">Débit Max Up (Mbps)</label>
              <input
                type="number"
                min={1}
                max={50}
                style={{ fontSize: '16px' }}
                value={networkConfig.defaultUpMbps}
                onChange={(e) =>
                  setNetworkConfig({ ...networkConfig, defaultUpMbps: e.target.value })
                }
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 text-sm"
              />
            </div>
          </div>

          <div>
            <label className="block font-semibold text-stone-600 mb-1">
              Durée Badge Visiteur Institution (heures)
            </label>
            <select
              value={networkConfig.visitorDurationHours}
              onChange={(e) =>
                setNetworkConfig({ ...networkConfig, visitorDurationHours: e.target.value })
              }
              className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-300 text-sm"
            >
              <option value="2">2 heures</option>
              <option value="4">4 heures (Recommandé)</option>
              <option value="8">8 heures (Journée complète)</option>
            </select>
          </div>

          <div className="space-y-2.5 pt-2 border-t border-stone-100">
            <label className="flex items-center justify-between cursor-pointer">
              <span className="font-medium text-stone-700">Isolation Client (AP Isolation)</span>
              <input
                type="checkbox"
                checked={networkConfig.autoClientIsolation}
                onChange={(e) =>
                  setNetworkConfig({ ...networkConfig, autoClientIsolation: e.target.checked })
                }
                className="w-4 h-4 accent-amber-800"
              />
            </label>

            <label className="flex items-center justify-between cursor-pointer">
              <span className="font-medium text-stone-700">Pass Roaming Multi-Bus actif</span>
              <input
                type="checkbox"
                checked={networkConfig.roamingEnabled}
                onChange={(e) =>
                  setNetworkConfig({ ...networkConfig, roamingEnabled: e.target.checked })
                }
                className="w-4 h-4 accent-amber-800"
              />
            </label>
          </div>
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-stone-950 hover:bg-stone-800 !text-white font-semibold text-xs flex items-center justify-center gap-2 transition shadow-2xs"
          >
            <Save className="w-3.5 h-3.5 text-amber-400" />
            <span className="!text-white">Enregistrer les paramètres</span>
          </button>
        </form>
      </div>
    </div>
  );
}
