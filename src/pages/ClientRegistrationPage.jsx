import React, { useState } from 'react';
import { toast } from 'react-toastify';
import { Building2, Bus, GraduationCap, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';

export default function ClientRegistrationPage() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    orgName: '',
    orgType: 'TRANSPORT',
    contactName: '',
    phone: '+243',
    city: 'Kinshasa',
    unitsCount: '1-5',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    toast.success('Votre demande de partenariat WIMO a bien été enregistrée !');
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900">
      <Navbar />
      <div className="max-w-2xl mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl p-6 sm:p-10 border border-stone-200 shadow-sm">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-14 h-14 text-emerald-600 mx-auto" />
              <h2 className="text-2xl font-bold text-stone-950">Demande transmise avec succès</h2>
              <p className="text-sm text-stone-600">
                Notre équipe technique basée à {formData.city} vous contactera sous 24h au <strong>{formData.phone}</strong> pour planifier l'installation de vos boîtiers Wi-Fi.
              </p>
            </div>
          ) : (
            <>
              <h1 className="text-2xl font-bold text-stone-950">Devenir Partenaire WIMO</h1>
              <p className="text-sm text-stone-600 mt-1 mb-6">
                Équipez vos véhicules, votre établissement scolaire ou votre institution et générez des revenus.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold uppercase text-stone-600 mb-2">Type d'activité</label>
                  <div className="grid grid-cols-3 gap-2.5">
                    {[
                      { id: 'TRANSPORT', label: 'Transport / Taxi', icon: Bus },
                      { id: 'EDUCATION', label: 'École / Univ.', icon: GraduationCap },
                      { id: 'INSTITUTION', label: 'Institution', icon: Building2 },
                    ].map((type) => (
                      <button
                        type="button"
                        key={type.id}
                        onClick={() => setFormData({ ...formData, orgType: type.id })}
                        className={`p-3 rounded-xl border text-xs font-semibold flex flex-col items-center gap-1.5 transition ${
                          formData.orgType === type.id
                            ? 'bg-stone-950 text-white border-stone-950'
                            : 'bg-stone-50 text-stone-700 border-stone-200'
                        }`}
                      >
                        <type.icon className="w-4 h-4 text-amber-500" />
                        {type.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">Nom de la société / Établissement</label>
                  <input
                    type="text"
                    required
                    value={formData.orgName}
                    onChange={(e) => setFormData({ ...formData, orgName: e.target.value })}
                    placeholder="Ex: Flotte Express Kinshasa / Institut Supérieur..."
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
                  />
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">Nom du responsable</label>
                    <input
                      type="text"
                      required
                      value={formData.contactName}
                      onChange={(e) => setFormData({ ...formData, contactName: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">Téléphone WhatsApp</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
                    />
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">Ville (RDC)</label>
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
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">Nombre de véhicules / sites</label>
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

                <button
                  type="submit"
                  className="w-full py-3.5 mt-2 rounded-xl bg-amber-800 hover:bg-amber-900 text-white font-semibold text-sm transition shadow-md"
                >
                  Soumettre ma demande d'équipement
                </button>
              </form>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
