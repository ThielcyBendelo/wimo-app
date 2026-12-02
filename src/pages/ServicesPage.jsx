import React from 'react';
import { Link } from 'react-router-dom';
import {
  Wifi,
  Lock,
  Check,
  QrCode,
  ArrowRight,
  Bus,
  GraduationCap,
  Building2,
  BatteryCharging,
  Ticket,
  Repeat,
  ShieldCheck,
} from 'lucide-react';
import Navbar from '../components/Navbar';

// Vos visuels locaux déjà présents dans src/assets/
import trans2Img from '../assets/trans2.jpeg';
import univImg from '../assets/univ.jpeg';
import instImg from '../assets/inst.jpeg';

export default function ServicesPage() {
  const solutions = [
    {
      badge: 'Mobilité Urbaine',
      icon: Bus,
      image: trans2Img,
      title: 'WIMO Transit (Taxis, Bus, Transco)',
      price: 'Partage de revenus jusqu’à 20%',
      demoLink: '/connect?nas=TAXI_KIN_042',
      featured: true,
      features: [
        'Boîtier 4G/5G anti-vibrations avec batterie de secours 8h',
        'Pass Roaming : le passager change de bus/taxi sans repayer',
        'Vente de tickets prépayés (Vouchers) par le receveur/chauffeur',
        'Suivi GPS de la flotte et revenus Mobile Money en temps réel',
      ],
    },
    {
      badge: 'Éducation & Campus',
      icon: GraduationCap,
      image: univImg,
      title: 'WIMO Campus (Écoles & Universités)',
      price: 'Déploiement sur mesure',
      demoLink: '/connect?nas=UNIKIN_SCIENCES',
      featured: false,
      features: [
        'Authentification par numéro matricule étudiant / enseignant',
        'Zero-Rating : accès gratuit à l’intranet & bibliothèque numérique',
        'Filtrage DNS (blocage sites inappropriés & réseaux sociaux en cours)',
        'Quotas horaires et bande passante équitable par auditoire',
      ],
    },
    {
      badge: 'Secteur Public & Privé',
      icon: Building2,
      image: instImg,
      title: 'WIMO Institution & Entreprise',
      price: 'Licence & Maintenance managée',
      demoLink: '/connect?nas=INST_GOV_01',
      featured: false,
      features: [
        'Badge visiteur numérique via QR Code temporaire (4h)',
        'Isolation stricte du réseau invité et du réseau interne (VLAN)',
        'Journaux de connexion chiffrés (traçabilité conforme RDC)',
        'Tunnel VPN sécurisé Tailscale et supervision 24/7',
      ],
    },
  ];

  const userPasses = [
    {
      name: 'Découverte Sponsorisé',
      duration: '15 minutes',
      data: '50 Mo',
      priceCdf: 'GRATUIT',
      desc: 'Idéal pour envoyer un message urgent ou consulter un itinéraire après une courte annonce locale.',
    },
    {
      name: 'Pass Trajet Express',
      duration: '45 minutes',
      data: 'Illimité',
      priceCdf: '500 FC',
      desc: 'Connexion instantanée sans SMS OTP via M-Pesa, Airtel Money, Orange Money ou Afrimoney.',
    },
    {
      name: 'Pass Roaming Journée',
      duration: '24 heures',
      data: 'Illimité',
      priceCdf: '2 500 FC',
      desc: 'Valable dans tous les bus et taxis partenaires WIMO de la ville pendant 24h.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900">
      <Navbar />

      {/* EN-TÊTE DE PAGE */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16">
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-900/10 border border-amber-800/20 text-amber-900 text-xs font-bold uppercase tracking-wider mb-3">
            <Wifi className="w-3.5 h-3.5 text-amber-800" /> Nos Offres & Infrastructures
          </div>
          <h1 className="text-3xl sm:text-5xl font-bold text-stone-950 tracking-tight leading-[1.15]">
            Des solutions Wi-Fi conçues pour les réalités du terrain en RDC
          </h1>
          <p className="text-sm sm:text-base text-stone-600 mt-4 leading-relaxed">
            Optimisation de la bande passante, tolérance aux coupures électriques, isolation client et intégration native du Mobile Money dès le scan du QR Code.
          </p>
        </div>

        {/* GRILLE DES 3 SOLUTIONS B2B */}
        <div className="grid lg:grid-cols-3 gap-8">
          {solutions.map((sol) => (
            <div
              key={sol.title}
              className={`bg-white rounded-3xl border overflow-hidden flex flex-col justify-between transition-all duration-300 hover:shadow-xl ${
                sol.featured ? 'border-amber-700/60 shadow-md ring-1 ring-amber-700/20' : 'border-stone-200 shadow-sm'
              }`}
            >
              <div>
                {/* Visuel d'en-tête */}
                <div className="relative h-44 w-full bg-stone-900 overflow-hidden">
                  <img
                    src={sol.image}
                    alt={sol.title}
                    loading="lazy"
                    className="w-full h-full object-cover object-center"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/25 to-transparent" />
                  <span className="absolute top-3.5 left-4 px-3 py-1 rounded-full text-[11px] font-bold bg-stone-950/85 text-amber-400 border border-stone-700">
                    {sol.badge}
                  </span>
                  <div className="absolute bottom-3.5 left-4 w-10 h-10 rounded-xl bg-stone-950 text-amber-400 border border-stone-700 flex items-center justify-center">
                    <sol.icon className="w-5 h-5" />
                  </div>
                </div>

                {/* Contenu de l'offre */}
                <div className="p-7 pb-4">
                  <h2 className="text-xl font-bold text-stone-950">{sol.title}</h2>
                  <p className="text-sm font-bold text-amber-800 mt-1 mb-6">{sol.price}</p>
                  <ul className="space-y-3">
                    {sol.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-stone-600">
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Boutons d'action (Contraste blanc garanti avec !text-white) */}
              <div className="p-7 pt-4 space-y-2.5">
                <Link
                  to="/partenaires"
                  className="w-full py-3 rounded-xl bg-stone-950 hover:bg-stone-800 !text-white text-center text-sm font-semibold transition flex items-center justify-center gap-2 shadow-sm"
                >
                  <span className="!text-white">Demander un déploiement</span>
                  <ArrowRight className="w-4 h-4 text-amber-400" />
                </Link>
                <Link
                  to={sol.demoLink}
                  className="w-full py-2.5 rounded-xl bg-amber-50 hover:bg-amber-100 !text-amber-950 border border-amber-200 text-center text-xs font-bold transition flex items-center justify-center gap-1.5"
                >
                  <QrCode className="w-3.5 h-3.5 text-amber-800" />
                  <span>Tester le portail usager</span>
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* SECTION TARIFS USAGERS (B2C MOBILE MONEY) */}
        <div className="mt-20 pt-14 border-t border-stone-200">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-800">
              Tarification Usagers Transparente
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-stone-950 mt-2">
              Des pass accessibles à tous les passagers et étudiants
            </h2>
            <p className="text-sm text-stone-600 mt-2">
              Paiement en 1 clic via M-Pesa, Airtel Money, Orange Money ou ticket prépayé en espèces.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {userPasses.map((pass) => (
              <div
                key={pass.name}
                className="bg-white rounded-2xl p-6 border border-stone-200 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-bold text-stone-500 uppercase">{pass.duration}</span>
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 text-xs font-bold">
                      {pass.data}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-stone-950">{pass.name}</h3>
                  <p className="text-2xl font-black text-amber-800 my-2">{pass.priceCdf}</p>
                  <p className="text-xs text-stone-600 leading-relaxed">{pass.desc}</p>
                </div>
                <Link
                  to="/connect?nas=TAXI_KIN_042"
                  className="mt-5 inline-flex items-center gap-1 text-xs font-bold text-stone-900 hover:text-amber-800 transition"
                >
                  Activer ce pass <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            ))}
          </div>
        </div>

        {/* BANDEAU TECHNOLOGIE TERRAIN RDC */}
        <div className="mt-16 bg-stone-950 !text-white rounded-3xl p-8 sm:p-10 border border-stone-800">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: BatteryCharging,
                title: 'Autonomie 8h sur Batterie',
                desc: 'Continuité de service garantie même moteur coupé ou lors des délestages.',
              },
              {
                icon: Repeat,
                title: 'Pass Roaming Multi-Bus',
                desc: 'Un forfait acheté le matin reste actif dans tous les véhicules partenaires.',
              },
              {
                icon: Ticket,
                title: 'Tickets Cash (Vouchers)',
                desc: 'Coupons prépayés vendus à bord ou à la cantine pour les usagers sans Mobile Money.',
              },
              {
                icon: ShieldCheck,
                title: 'Isolation Client Stricte',
                desc: 'Pare-feu MikroTik bloquant toute communication entre téléphones connectés.',
              },
            ].map((item) => (
              <div key={item.title} className="space-y-2">
                <div className="w-10 h-10 rounded-xl bg-amber-800/30 border border-amber-500/30 flex items-center justify-center text-amber-400">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-sm font-bold !text-white">{item.title}</h3>
                <p className="text-xs text-stone-400 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
