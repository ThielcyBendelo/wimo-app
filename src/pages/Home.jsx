import React from 'react';
import { Link } from 'react-router-dom';
import { QrCode, Smartphone, Wifi, Bus, GraduationCap, Building2, ShieldCheck, ArrowRight, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#faf9f6] pt-0 text-stone-900 font-sans">
      <Navbar />

      {/* HERO SECTION */}
      <section className="relative overflow-hidden pt-0 pb-15 lg:pt-20 lg:pb-28 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-900/10 border border-amber-800/20 text-amber-900 text-xs font-semibold">
              <span className="w-2 h-2 rounded-full bg-amber-700 animate-pulse" />
              Infrastructure Wi-Fi Intelligente en RDC
            </div>

            <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-stone-950 leading-[1.1]">
              Le Wi-Fi sécurisé à bord et sur site,{' '}
              <span className="text-amber-800">dès le scan du QR Code.</span>
            </h1>

            <p className="text-base sm:text-lg text-stone-600 max-w-2xl leading-relaxed">
              WIMO déploie des points d'accès haut débit sécurisés dans les transports publics, taxis, écoles, universités et institutions de la République Démocratique du Congo.
            </p>

            <div className="flex flex-col sm:flex-row gap-3.5 pt-2">
              <Link
                to="/connect?nas=TAXI_KIN_042"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-stone-950 hover:bg-stone-800 text-white font-semibold text-sm transition shadow-lg"
              >
                <QrCode className="w-4 h-4 text-amber-400" />
                Simuler un Scan QR Code
              </Link>
              <Link
                to="/partenaires"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-stone-100 text-stone-900 border border-stone-300 font-semibold text-sm transition"
              >
                Équiper ma flotte ou mon campus
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="pt-4 flex flex-wrap items-center gap-6 text-xs text-stone-500 font-medium">
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Paiement M-Pesa, Airtel, Orange</span>
              <span className="flex items-center gap-1.5"><CheckCircle2 className="w-4 h-4 text-emerald-600" /> Isolation client & Chiffrement</span>
            </div>
          </div>

          {/* CARTE VISUELLE INTERACTIVE DU PARCOURS QR */}
          <div className="lg:col-span-5">
            <div className="bg-stone-950 text-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-stone-800 relative">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4 mb-6">
                <div>
                  <p className="text-xs text-amber-400 font-semibold uppercase tracking-wider">Parcours Usager</p>
                  <h2 className="text-lg font-bold mt-0.5">Connexion en 10 secondes</h2>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-amber-800/30 border border-amber-500/30 flex items-center justify-center">
                  <Wifi className="w-5 h-5 text-amber-400" />
                </div>
              </div>

              <div className="space-y-5">
                {[
                  { step: '01', title: 'Scannez le QR Code', desc: 'À bord du taxi/bus ou dans l’enceinte de l’université.', icon: QrCode },
                  { step: '02', title: 'Identifiez-vous', desc: 'Numéro mobile (+243) par OTP ou matricule étudiant.', icon: Smartphone },
                  { step: '03', title: 'Naviguez librement', desc: 'Pass gratuit sponsorisé ou forfait Mobile Money instantané.', icon: ShieldCheck },
                ].map((item) => (
                  <div key={item.step} className="flex items-start gap-4 p-3.5 rounded-2xl bg-stone-900/90 border border-stone-800">
                    <span className="text-xs font-bold text-amber-400 bg-amber-950 px-2.5 py-1 rounded-lg border border-amber-800/40">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="text-sm font-semibold text-white">{item.title}</h3>
                      <p className="text-xs text-stone-400 mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTEURS COUVERTS */}
      <section className="py-16 bg-white border-t border-stone-200 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-950">Une connectivité adaptée à chaque environnement</h2>
            <p className="text-sm text-stone-600 mt-2">
              Des boîtiers mobiles embarqués aux infrastructures campus haute densité.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {[
              {
                icon: Bus,
                title: 'Transports Publics & Taxis',
                desc: 'Routeurs 4G/5G embarqués avec batterie autonome. Génère des revenus additionnels pour les chauffeurs et propriétaires de flottes.',
              },
              {
                icon: GraduationCap,
                title: 'Écoles & Universités',
                desc: 'Portail captif par matricule étudiant, accès gratuit aux ressources pédagogiques locales et filtrage sécurisé des contenus.',
              },
              {
                icon: Building2,
                title: 'Institutions & Entreprises',
                desc: 'Gestion intelligente des visiteurs par QR Code temporaire, isolation totale du réseau interne et traçabilité conforme.',
              },
            ].map((card) => (
              <div key={card.title} className="p-6 rounded-2xl bg-[#faf9f6] border border-stone-200 hover:border-amber-800/40 transition">
                <div className="w-11 h-11 rounded-xl bg-stone-950 text-amber-400 flex items-center justify-center mb-4">
                  <card.icon className="w-5 h-5" />
                </div>
                <h3 className="text-lg font-bold text-stone-950 mb-2">{card.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
