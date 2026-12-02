import React, { useState } from 'react';
import {
  Phone,
  Mail,
  MapPin,
  MessageSquare,
  Clock,
  CheckCircle2,
  HelpCircle,
  ChevronDown,
  Send,
  ShieldCheck,
} from 'lucide-react';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '+243',
    subject: 'Deploiement Flotte / Campus',
    message: '',
  });

  const handleSend = (e) => {
    e.preventDefault();
    setSent(true);
    toast.success('Message envoyé à l’équipe WIMO RDC !');
  };

  const faqs = [
    {
      q: 'Que faire si le paiement Mobile Money est validé mais le Wi-Fi ne démarre pas ?',
      a: 'Ouvrez votre navigateur et rafraîchissez la page du portail ou saisissez votre numéro sur l’écran de connexion : le système réactive automatiquement votre session valide.',
    },
    {
      q: 'Combien de temps prend l’installation dans un bus, un taxi ou une école ?',
      a: 'L’installation d’un boîtier embarqué WIMO prend moins de 30 minutes. Pour un campus universitaire ou une institution, notre équipe réalise un audit sous 24h à Kinshasa et en province.',
    },
    {
      q: 'Comment fonctionne le Pass Roaming multi-véhicules ?',
      a: 'Si vous achetez un Pass Journée (24h) dans un bus partenaire WIMO et que vous changez de taxi ou de bus plus tard, votre téléphone se reconnecte automatiquement sans repayer.',
    },
  ];
  const whatsappDirectUrl =
    'https://wa.me' +
    encodeURIComponent('Bonjour support WIMO RDC, je vous contacte au sujet de : ' + formData.subject);


  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-14">
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* COLONNE GAUCHE : COORDONNÉES & SUPPORT DIRECT */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-900/10 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
                <ShieldCheck className="w-3.5 h-3.5 text-amber-800" /> Assistance & Déploiement RDC
              </span>
              <h1 className="text-3xl sm:text-4xl font-bold text-stone-950 tracking-tight">
                Contactez l’équipe WIMO
              </h1>
              <p className="text-sm text-stone-600 mt-3 leading-relaxed">
                Une question technique sur le déploiement dans votre université, votre institution ou votre flotte de transport ? Notre support basé à Kinshasa vous répond rapidement.
              </p>
            </div>

            {/* Cartes d'information */}
            <div className="bg-white rounded-3xl p-6 border border-stone-200 space-y-4 text-sm">
              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-800 shrink-0">
                  <MapPin className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-stone-950 text-xs uppercase tracking-wider">Siège Technique</p>
                  <p className="text-stone-600 mt-0.5">Gombe, Kinshasa — République Démocratique du Congo</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-800 shrink-0">
                  <Phone className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-stone-950 text-xs uppercase tracking-wider">Ligne Directe & Urgences</p>
                  <p className="text-stone-600 mt-0.5">+243 81 000 0000 (Support & Déploiement)</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-800 shrink-0">
                  <Mail className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-stone-950 text-xs uppercase tracking-wider">E-mail Professionnel</p>
                  <p className="text-stone-600 mt-0.5">contact@wimo.cd</p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="w-9 h-9 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                  <Clock className="w-4 h-4" />
                </div>
                <div>
                  <p className="font-bold text-stone-950 text-xs uppercase tracking-wider">Disponibilité</p>
                  <p className="text-stone-600 mt-0.5">Lun – Sam : 07h30 à 20h00 (Supervision réseau 24/7)</p>
                </div>
              </div>
            </div>

            {/* Bouton WhatsApp Direct */}
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noreferrer"
              className="w-full py-3.5 px-5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 !text-white font-bold text-sm flex items-center justify-center gap-2 shadow-md transition"
            >
              <MessageSquare className="w-4 h-4" />
              <span className="!text-white">Discuter en direct sur WhatsApp</span>
            </a>
          </div>

          {/* COLONNE DROITE : FORMULAIRE DE CONTACT STRUCTURÉ */}
          <div className="lg:col-span-7 bg-white p-6 sm:p-9 rounded-3xl border border-stone-200 shadow-sm">
            {sent ? (
              <div className="text-center py-10 space-y-4">
                <div className="w-14 h-14 rounded-full bg-emerald-100 text-emerald-700 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h2 className="text-2xl font-bold text-stone-950">Message bien reçu !</h2>
                <p className="text-sm text-stone-600 max-w-md mx-auto">
                  Merci <strong>{formData.fullName}</strong>. Un conseiller technique WIMO RDC vous répondra très rapidement par téléphone ou e-mail.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setFormData({ ...formData, message: '' });
                  }}
                  className="px-5 py-2.5 rounded-xl bg-stone-950 !text-white text-xs font-semibold"
                >
                  Envoyer un autre message
                </button>
              </div>
            ) : (
              <form onSubmit={handleSend} className="space-y-4">
                <h2 className="text-xl font-bold text-stone-950 mb-1">Envoyez-nous un message</h2>
                <p className="text-xs text-stone-500 mb-4">
                  Sélectionnez l’objet de votre demande pour être orienté vers le bon service.
                </p>

                <div>
                  <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                    Objet de la demande
                  </label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
                  >
                    <option value="Deploiement Flotte / Campus">Équiper un bus, taxi, école ou entreprise</option>
                    <option value="Support Usager / Mobile Money">Assistance connexion Wi-Fi / Mobile Money</option>
                    <option value="Partenariat & Publicite">Diffuser de la publicité locale sur le portail</option>
                    <option value="Autre demande">Autre renseignement</option>
                  </select>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                      Votre nom complet *
                    </label>
                    <input
                      type="text"
                      required
                      style={{ fontSize: '16px' }}
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      placeholder="Ex: Sarah Kabasele"
                      className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                      Téléphone (RDC) *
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
                <div>
                  <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                    Adresse e-mail *
                  </label>
                  <input
                    type="email"
                    required
                    style={{ fontSize: '16px' }}
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    placeholder="nom@entreprise.cd"
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">
                    Votre message *
                  </label>
                  <textarea
                    rows={4}
                    required
                    style={{ fontSize: '16px' }}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Décrivez votre besoin (nombre de bus, taille du campus, ville...)"
                    className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 rounded-xl bg-stone-950 hover:bg-stone-800 !text-white font-semibold text-sm flex items-center justify-center gap-2 transition shadow-md"
                >
                  <Send className="w-4 h-4 text-amber-400" />
                  <span className="!text-white">Envoyer le message</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* SECTION FAQ RAPIDE */}
        <div className="max-w-3xl mx-auto pt-6 space-y-4">
          <div className="text-center mb-6">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-800">
              <HelpCircle className="w-4 h-4" /> Questions Fréquentes
            </span>
            <h2 className="text-2xl font-bold text-stone-950 mt-1">
              Réponses rapides aux usagers et partenaires
            </h2>
          </div>

          <div className="space-y-3">
            {faqs.map((item, idx) => {
              const isOpen = openFaq === idx;
              return (
                <div
                  key={item.q}
                  className="bg-white rounded-2xl border border-stone-200 overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-bold text-sm text-stone-950 hover:bg-stone-50 transition"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-stone-500 shrink-0 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-stone-600 leading-relaxed border-t border-stone-100 pt-3">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

