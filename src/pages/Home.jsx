import React from 'react';
import { Link } from 'react-router-dom';
import { QrCode, Smartphone, Wifi, Bus, GraduationCap, Building2, ShieldCheck, ArrowRight, CheckCircle2, 
  Car, School, Landmark, Briefcase, ArrowUpRight
 } from 'lucide-react';
import Navbar from '../components/Navbar';
import trans2Img from '../assets/trans2.jpeg';
import trans1Img from '../assets/trans1.jpeg';
import ecoImg from '../assets/eco.jpeg';
import univImg from '../assets/univ.jpeg';
import instImg from '../assets/inst.jpeg';
import entreImg from '../assets/entre.jpeg';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#faf9f6] pt-0 text-stone-900 font-sans">
      <Navbar />

      {/* HERO SECTION (REMONTÉE + CONTRASTE BLANC GARANTI) */}
      <section className="relative overflow-hidden pt-6 pb-14 lg:pt-10 lg:pb-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start lg:items-center">
          <div className="lg:col-span-7 space-y-5">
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

            <div className="flex flex-col sm:flex-row gap-3.5 pt-1">
              <Link
                to="/connect?nas=TAXI_KIN_042"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-stone-950 hover:bg-stone-800 !text-white font-semibold text-sm transition shadow-lg"
              >
                <QrCode className="w-4 h-4 text-amber-400" />
                <span className="!text-white">Simuler un Scan QR Code</span>
              </Link>
              <Link
                to="/partenaires"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-white hover:bg-stone-100 !text-stone-900 border border-stone-300 font-semibold text-sm transition"
              >
                <span>Équiper ma flotte ou mon campus</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-6 text-xs text-stone-500 font-medium">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Paiement M-Pesa, Airtel, Orange
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" /> Isolation client & Chiffrement
              </span>
            </div>
          </div>

          {/* CARTE VISUELLE INTERACTIVE DU PARCOURS QR */}
          <div className="lg:col-span-5">
            <div className="bg-stone-950 !text-white rounded-3xl p-6 sm:p-7 shadow-2xl border border-stone-800 relative">
              <div className="flex items-center justify-between border-b border-stone-800 pb-4 mb-5">
                <div>
                  <p className="text-xs text-amber-400 font-semibold uppercase tracking-wider">Parcours Usager</p>
                  <h2 className="text-lg font-bold mt-0.5 !text-white">Connexion en 10 secondes</h2>
                </div>
                <div className="w-11 h-11 rounded-2xl bg-amber-800/30 border border-amber-500/30 flex items-center justify-center">
                  <Wifi className="w-5 h-5 text-amber-400" />
                </div>
              </div>

              <div className="space-y-4">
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
                      <h3 className="text-sm font-semibold !text-white">{item.title}</h3>
                      <p className="text-xs text-stone-300 mt-1">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

            {/* SECTEURS COUVERTS (6 CARTES AVEC VISUELS TERRAIN) */}
      <section className="py-16 bg-white border-t border-stone-200 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <span className="inline-block px-3 py-1 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-bold uppercase tracking-wider text-amber-900 mb-3">
              Déploiement Multi-Secteurs RDC
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-950">
              Une connectivité adaptée à chaque environnement
            </h2>
            <p className="text-sm text-stone-600 mt-2">
              Des boîtiers mobiles embarqués aux infrastructures campus et sièges sociaux haute densité.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Bus,
                image: trans2Img,
                tag: 'Mobilité Urbaine',
                title: 'Transports Publics',
                desc: 'Routeurs 4G/5G haute capacité pour bus (Transco, Esprit de Vie) avec Pass Roaming multi-trajets et revenus partagés par ligne.',
                link: '/connect?nas=BUS_KIN_001',
              },
              {
                icon: Car,
                image: trans1Img,
                tag: 'Course Express',
                title: 'Taxis & VTC',
                desc: 'Boîtiers compacts autonomes sur batterie. Connexion instantanée par QR Code et revenus additionnels quotidiens pour le chauffeur.',
                link: '/connect?nas=TAXI_KIN_042',
              },
              {
                icon: School,
                image: ecoImg,
                tag: 'Éducation Sécurisée',
                title: 'Écoles & Instituts',
                desc: 'Contrôle parental intégré, filtrage automatique des contenus sensibles et accès dédié aux ressources scolaires numériques.',
                link: '/connect?nas=ECOLE_KIN_01',
              },
              {
                icon: GraduationCap,
                image: univImg,
                tag: 'Haute Densité',
                title: 'Universités & Campus',
                desc: 'Authentification par matricule étudiant, accès gratuit (Zero-Rating) à l’intranet/bibliothèque et forfaits étudiants abordables.',
                link: '/connect?nas=UNIKIN_SCIENCES',
              },
              {
                icon: Landmark,
                image: instImg,
                tag: 'Secteur Public',
                title: 'Institutions & Ministères',
                desc: 'Portail d’accueil officiel pour les usagers, traçabilité réglementaire des sessions et cloisonnement strict des réseaux sensibles.',
                link: '/connect?nas=INST_GOV_01',
              },
              {
                icon: Briefcase,
                image: entreImg,
                tag: 'Corporate & Banques',
                title: 'Entreprises & Sièges Sociaux',
                desc: 'Gestion intelligente des visiteurs par badge QR temporaire, isolation totale du LAN interne et bande passante garantie.',
                link: '/connect?nas=CORP_KIN_01',
              },
            ].map((card) => (
              <div
                key={card.title}
                className="group rounded-2xl bg-[#faf9f6] border border-stone-200 hover:border-amber-800/40 hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col"
              >
                {/* Conteneur Image + Badge + Icône flottante */}
                <div className="relative h-48 w-full overflow-hidden bg-stone-900">
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/75 via-stone-950/20 to-transparent" />

                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-stone-950/80 backdrop-blur-xs text-[10px] font-bold uppercase tracking-wider text-amber-400 border border-stone-700/70">
                    {card.tag}
                  </span>

                  <div className="absolute bottom-3 left-4 w-10 h-10 rounded-xl bg-stone-950 text-amber-400 border border-stone-700 flex items-center justify-center shadow-md">
                    <card.icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Contenu Texte */}
                <div className="p-6 flex-1 flex flex-col justify-between">
                  <div>
                    <h3 className="text-lg font-bold text-stone-950 mb-2 group-hover:text-amber-800 transition-colors">
                      {card.title}
                    </h3>
                    <p className="text-sm text-stone-600 leading-relaxed">{card.desc}</p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-stone-200/70 flex items-center justify-between">
                    <Link
                      to={card.link}
                      className="inline-flex items-center gap-1 text-xs font-bold text-amber-800 hover:text-amber-950 transition"
                    >
                      Tester le portail <ArrowUpRight className="w-3.5 h-3.5" />
                    </Link>
                    <span className="text-[11px] font-medium text-stone-400">Wi-Fi QR RDC</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
