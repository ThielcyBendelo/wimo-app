import React from 'react';
import { Phone, Mail, MapPin, MessageSquare } from 'lucide-react';
import { toast } from 'react-toastify';
import Navbar from '../components/Navbar';

export default function ContactPage() {
  const handleSend = (e) => {
    e.preventDefault();
    toast.success('Message envoyé à l’équipe WIMO RDC !');
    e.target.reset();
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 grid md:grid-cols-2 gap-10">
        <div className="space-y-6">
          <h1 className="text-3xl font-bold text-stone-950">Contactez l'équipe WIMO</h1>
          <p className="text-sm text-stone-600 leading-relaxed">
            Une question technique sur le déploiement dans votre université, votre institution ou votre flotte de transport ? Notre support basé à Kinshasa vous répond.
          </p>
          <div className="space-y-4 text-sm">
            <div className="flex items-center gap-3">
              <MapPin className="w-5 h-5 text-amber-800" />
              <span>Kinshasa, République Démocratique du Congo</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-amber-800" />
              <span>+243 81 000 0000 (Support & Déploiement)</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-amber-800" />
              <span>contact@wimo.cd</span>
            </div>
          </div>
        </div>

        <form onSubmit={handleSend} className="bg-white p-6 sm:p-8 rounded-3xl border border-stone-200 space-y-4">
          <input
            type="text"
            required
            placeholder="Votre nom complet"
            className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm"
          />
          <input
            type="email"
            required
            placeholder="Adresse e-mail"
            className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm"
          />
          <textarea
            rows={4}
            required
            placeholder="Décrivez votre besoin (nombre de bus, taille du campus...)"
            className="w-full px-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm"
          />
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-stone-950 hover:bg-stone-800 text-white font-semibold text-sm flex items-center justify-center gap-2"
          >
            <MessageSquare className="w-4 h-4 text-amber-400" /> Envoyer le message
          </button>
        </form>
      </div>
    </div>
  );
}
