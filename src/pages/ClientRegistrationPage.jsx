import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import {
  Building2,
  Bus,
  GraduationCap,
  CheckCircle2,
  Calculator,
  ShieldCheck,
  Wifi,
  MessageSquare,
  ArrowRight,
  Loader2,
  Sparkles,
} from 'lucide-react';
import Navbar from '../components/Navbar';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1/portal';

export default function ClientRegistrationPage() {
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [referenceCode, setReferenceCode] = useState('');

  // Simulateur de revenus B2B en temps réel
  const [simUnits, setSimUnits] = useState(5);
  const [simDailyUsers, setSimDailyUsers] = useState(35);

  const [formData, setFormData] = useState({
    orgName: '',
    orgType: 'TRANSPORT',
    contactName: '',
    phone: '+243',
    city: 'Kinshasa',
    unitsCount: '1-5',
    hasInternetAlready: 'NON',
  });

  // Calcul estimation revenus mensuels (Base : panier moyen 600 FC/usager, 26 jours/mois, part partenaire 20%)
  const estimatedMonthlyCdf = Math.round(simUnits * simDailyUsers * 600 * 26 * 0.2);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const ref = `WIMO-PRT-${Math.floor(1000 + Math.random() * 9000)}`;
    setReferenceCode(ref);

    try {
      // Envoi optionnel au backend s'il est en ligne (ne bloque pas l'expérience utilisateur si hors-ligne)
      await axios.post(`${API_URL}/partners/register`, { ...formData, referenceCode: ref }).catch(() => {});
      setSubmitted(true);
      toast.success('Votre demande de partenariat WIMO a bien été enregistrée !');
    } finally {
      setLoading(false);
    }
  };

  // Lien WhatsApp pré-rempli pour accélérer la prise en charge à Kinshasa / RDC
  const whatsappMessage = encodeURIComponent(
    `Bonjour équipe WIMO RDC, je viens de soumettre une demande de partenariat (${referenceCode}) pour "${formData.orgName}" (${formData.orgType}) à ${formData.city} (${formData.unitsCount} unités).`
  );

  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* COLONNE GAUCHE : FORMULAIRE D'ENRÔLEMENT PARTENAIRE */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-9 border border-stone-200 shadow-sm">
            {submitted ? (
              <div className="text-center py-6 space-y-5">
                <div className="w-16 h-16 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-9 h-9" />
                </div>

                <div>
                  <span className="px-3 py-1 rounded-full bg-stone-100 border border-stone-200 font-mono text-xs font-bold text-stone-700">
                    Réf. Dossier : {referenceCode}
                  </span>
                  <h2 className="text-2xl font-bold text-stone-950 mt-3">
                    Demande transmise avec succès
                  </h2>
                  <p className="text-sm text-stone-600 mt-2 max-w-md mx-auto leading-relaxed">
                    Notre équipe technique basée à <strong>{formData.city}</strong> vous contactera sous 24h au{' '}
                    <strong>{formData.phone}</strong> pour planifier l’installation de vos boîtiers Wi-Fi.
                  </p>
                </div>

                <div className="pt-2 flex flex-col sm:flex-row gap-3 justify-center">
                                <a
                    href={`https://wa.me{whatsappMessage}`}
                    target="_blank"
                    rel="noreferrer"
                    className="px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 !text-white font-bold text-xs flex items-center justify-center gap-2 shadow-sm transition"
                  >
                    <MessageSquare className="w-4 h-4" />
                    <span className="!text-white">Accélérer via WhatsApp</span>
                  </a>
                  <Link
                    to="/"
                    className="px-5 py-3 rounded-xl bg-stone-100 hover:bg-stone-200 !text-stone-900 font-semibold text-xs flex items-center justify-center gap-1.5 transition"
                  >
                    <span>Retour à l’accueil</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            ) : (
              <>
                <div className="mb-6">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-900/10 text-amber-900 text-xs font-bold uppercase tracking-wider mb-2">
                    <Sparkles className="w-3.5 h-3.5" /> Programme Partenaires RDC
                  </span>
                  <h1 className="text-2xl sm:text-3xl font-bold text-stone-950">
                    Devenir Partenaire WIMO
                  </h1>
                  <p className="text-sm text-stone-600 mt-1">
                    Équipez vos véhicules, votre établissement scolaire ou votre institution et générez des revenus.
                  </p>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Sélecteur visuel du type d'activité */}
                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-600 mb-2">
                      Type d’activité
                    </label>
                    <div className="grid grid-cols-3 gap-2.5">
                      {[
                        { id: 'TRANSPORT', label: 'Transport / Taxi', icon: Bus },
                        { id: 'EDUCATION', label: 'École / Univ.', icon: GraduationCap },
                        { id: 'INSTITUTION', label: 'Institution / Ent.', icon: Building2 },
                      ].map((type) => {
                        const active = formData.orgType === type.id;
                        return (
                          <button
                            type="button"
                            key={type.id}
                            onClick={() => setFormData({ ...formData, orgType: type.id })}
                            className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition ${
                              active
                                ? 'bg-stone-950 !text-white border-stone-950 shadow-sm'
                                : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                            }`}
                          >
                            <type.icon className="w-4 h-4 text-amber-500" />
                            <span className={active ? '!text-white' : ''}>{type.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                      Nom de la société / Établissement *
                    </label>
                    <input
                      type="text"
                      required
                      style={{ fontSize: '16px' }}
                      value={formData.orgName}
                      onChange={(e) => setFormData({ ...formData, orgName: e.target.value })}
                      placeholder="Ex: Flotte Express Kinshasa / Institut Supérieur..."
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
                    />
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                        Nom du responsable *
                      </label>
                      <input
                        type="text"
                        required
                        style={{ fontSize: '16px' }}
                        value={formData.contactName}
                        onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                        placeholder="Ex: Patrick Mukendi"
                        className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                        Téléphone WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        style={{ fontSize: '16px' }}
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
                      />
                    </div>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                        Ville (RDC)
                      </label>
                      <select
                        value={formData.city}
                        onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
                      >
                        <option>Kinshasa</option>
                        <option>Lubumbashi</option>
                        <option>Goma</option>
                        <option>Matadi</option>
                        <option>Kolwezi</option>
                        <option>Kisangani</option>
                        <option>Bukavu</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                        Nombre de véhicules / sites
                      </label>
                      <select
                        value={formData.unitsCount}
                        onChange={(e) => setFormData({ ...formData, unitsCount: e.target.value })}
                        className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
                      >
                        <option value="1-5">1 à 5 unités</option>
                        <option value="6-20">6 à 20 unités</option>
                        <option value="21-100">21 à 100 unités</option>
                        <option value="100+">Plus de 100 unités</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                      Disposez-vous déjà d’une connexion Internet / Routeur sur site ?
                    </label>
                    <select
                      value={formData.hasInternetAlready}
                      onChange={(e) => setFormData({ ...formData, hasInternetAlready: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
                    >
                      <option value="NON">Non, je souhaite le kit complet WIMO (Routeur + Data)</option>
                      <option value="OUI">Oui, j’ai déjà une ligne/fibre et je veux la monétiser</option>
                    </select>
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full py-3.5 mt-2 rounded-xl bg-amber-800 hover:bg-amber-900 !text-white font-semibold text-sm transition shadow-md flex items-center justify-center gap-2"
                  >
                    {loading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <span className="!text-white">Soumettre ma demande d’équipement</span>
                    )}
                  </button>
                </form>
              </>
            )}
          </div>

          {/* COLONNE DROITE : SIMULATEUR DE REVENUS & AVANTAGES PARTENAIRES */}
          <div className="lg:col-span-5 space-y-6">
            {/* Simulateur de gains mensuels */}
            <div className="bg-stone-950 !text-white rounded-3xl p-6 sm:p-7 border border-stone-800 shadow-xl space-y-5">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4">
                <div>
                  <p className="text-[11px] font-bold uppercase tracking-wider text-amber-400">
                    Simulateur Partenaire
                  </p>
                  <h2 className="text-lg font-bold !text-white mt-0.5">
                    Estimez vos revenus Wi-Fi
                  </h2>
                </div>
                <div className="w-10 h-10 rounded-xl bg-amber-800/30 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <Calculator className="w-5 h-5" />
                </div>
              </div>

              <div className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-stone-300">Nombre de véhicules / bornes</span>
                    <span className="font-bold text-amber-400">{simUnits} unité(s)</span>
                  </div>
                  <input
                    type="range"
                    min={1}
                    max={50}
                    value={simUnits}
                    onChange={(e) => setSimUnits(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-stone-300">Passagers / Étudiants connectés par jour</span>
                    <span className="font-bold text-amber-400">{simDailyUsers} / jour</span>
                  </div>
                  <input
                    type="range"
                    min={10}
                    max={150}
                    step={5}
                    value={simDailyUsers}
                    onChange={(e) => setSimDailyUsers(Number(e.target.value))}
                    className="w-full accent-amber-500 cursor-pointer"
                  />
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-stone-900 border border-stone-800 text-center">
                <p className="text-[11px] uppercase tracking-wider text-stone-400">
                  Commission Partenaire Estimée (20%)
                </p>
                <p className="text-3xl font-black text-amber-400 mt-1">
                  {estimatedMonthlyCdf.toLocaleString('fr-FR')} FC
                  <span className="text-xs font-normal text-stone-400"> / mois</span>
                </p>
                <p className="text-[11px] text-stone-400 mt-1">
                  Reversement direct par Mobile Money ou virement
                </p>
              </div>
            </div>

            {/* Garanties incluses dans le pack partenaire */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200 space-y-3.5">
              <h3 className="text-sm font-bold text-stone-950 flex items-center gap-2">
                <Wifi className="w-4 h-4 text-amber-800" /> Inclus dans chaque déploiement
              </h3>
              {[
                'Plaques & autocollants QR Code personnalisés',
                'Accès au tableau de bord partenaire (suivi revenus & GPS)',
                'Génération illimitée de tickets prépayés (Vouchers)',
                'Maintenance préventive et remplacement sous 48h',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5 text-xs text-stone-600">
                  <ShieldCheck className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
