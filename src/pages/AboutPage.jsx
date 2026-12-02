import React from 'react';
import { Link } from 'react-router-dom';
import {
  ShieldCheck,
  Lock,
  Server,
  EyeOff,
  QrCode,
  Cpu,
  ArrowRight,
  CheckCircle2,
  Globe,
  Smartphone,
} from 'lucide-react';
import Navbar from '../components/Navbar';

export default function AboutPage() {
  const securityPillars = [
    {
      icon: EyeOff,
      badge: 'Protection Locale',
      title: 'Isolation stricte des usagers (Client Isolation)',
      desc: 'Chaque smartphone connecté dans un taxi, un bus ou un auditoire est totalement isolé des autres appareils sur le même point d’accès pour bloquer toute tentative d’intrusion.',
    },
    {
      icon: Lock,
      badge: 'Chiffrement VPN',
      title: 'Tunnels chiffrés de bout en bout',
      desc: 'Tous nos boîtiers communiquent avec nos serveurs centraux via des tunnels VPN chiffrés (WireGuard / Tailscale) protégeant les paiements Mobile Money et les données.',
    },
    {
      icon: ShieldCheck,
      badge: 'Réglementation RDC',
      title: 'Conformité légale & Traçabilité',
      desc: 'Identification par numéro mobile (+243), matricule étudiant ou badge visiteur temporaire garantissant une traçabilité conforme aux normes télécoms en RDC.',
    },
    {
      icon: Server,
      badge: 'Qualité de Service',
      title: 'Gestion intelligente du débit (QoS / RADIUS)',
      desc: 'Contrôle dynamique par protocole FreeRADIUS empêchant la saturation du réseau par les téléchargements lourds et garantissant une navigation fluide pour tous.',
    },
  ];

  const architectureSteps = [
    {
      step: '01',
      icon: QrCode,
      title: 'Borne Terrain MikroTik / OpenWrt',
      desc: 'Pare-feu embarqué avec isolation VLAN, Walled Garden (accès gratuit aux sites éducatifs) et redirection captif instantanée.',
    },
    {
      step: '02',
      icon: Cpu,
      title: 'Passerelle Cloud & FreeRADIUS',
      desc: 'Authentification en temps réel, gestion du Pass Roaming multi-véhicules, validation des tickets cash et paiement PawaPay.',
    },
    {
      step: '03',
      icon: Globe,
      title: 'Supervision & Partage de Revenus',
      desc: 'Tableau de bord partenaire transparent avec suivi des sessions actives, état des routeurs et reversement automatique.',
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900">
      <Navbar />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-16 space-y-14">
        {/* EN-TÊTE MISSION & VISION */}
        <div className="grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7 space-y-4">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-900/10 border border-amber-800/20 text-amber-900 text-xs font-bold uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-800" /> Architecture & Confiance
            </div>
            <h1 className="text-3xl sm:text-5xl font-bold text-stone-950 tracking-tight leading-[1.15]">
              Démocratiser l’accès Internet sécurisé en République Démocratique du Congo
            </h1>
            <p className="text-sm sm:text-base text-stone-600 leading-relaxed">
              WIMO est né d’un constat simple : la connectivité mobile reste coûteuse et instable lors des déplacements quotidiens et sur les campus universitaires. Notre mission est d’offrir un accès Wi-Fi fiable, instantané et hautement sécurisé grâce à une architecture réseau pensée pour le terrain congolais.
            </p>
          </div>

          {/* Carte Chiffres / Engagements clés */}
          <div className="lg:col-span-5 bg-stone-950 !text-white rounded-3xl p-6 sm:p-7 border border-stone-800 shadow-xl space-y-4">
            <p className="text-xs font-bold uppercase tracking-wider text-amber-400">
              Standards Techniques WIMO
            </p>
            <div className="grid grid-cols-2 gap-3.5">
              {[
                { value: '< 15 sec', label: 'Temps de connexion après scan QR' },
                { value: '100%', label: 'Isolation entre appareils clients' },
                { value: '4 Réseaux', label: 'M-Pesa, Airtel, Orange, Afrimoney' },
                { value: '24/7', label: 'Supervision VPN & état des bornes' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="p-3.5 rounded-2xl bg-stone-900/90 border border-stone-800"
                >
                  <p className="text-xl font-black text-amber-400">{stat.value}</p>
                  <p className="text-[11px] text-stone-300 mt-1 leading-snug">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* LES 4 PILIERS DE SÉCURITÉ */}
        <div className="space-y-6">
          <div>
            <h2 className="text-2xl font-bold text-stone-950">
              Une sécurité conçue pour les usagers et les institutions
            </h2>
            <p className="text-sm text-stone-600 mt-1">
              Protection des données personnelles, cloisonnement réseau et conformité réglementaire.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {securityPillars.map((item) => (
              <div
                key={item.title}
                className="p-6 bg-white rounded-2xl border border-stone-200 hover:border-amber-800/40 hover:shadow-md transition"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="w-11 h-11 rounded-xl bg-stone-950 text-amber-400 flex items-center justify-center">
                    <item.icon className="w-5 h-5" />
                  </div>
                  <span className="px-2.5 py-1 rounded-full bg-amber-50 border border-amber-200 text-[11px] font-bold text-amber-900">
                    {item.badge}
                  </span>
                </div>
                <h3 className="text-base font-bold text-stone-950 mb-2">{item.title}</h3>
                <p className="text-sm text-stone-600 leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* ARCHITECTURE TECHNIQUE EN 3 COUCHES */}
        <div className="bg-white rounded-3xl p-7 sm:p-9 border border-stone-200 space-y-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-amber-800">
              Comment ça fonctionne
            </span>
            <h2 className="text-2xl font-bold text-stone-950 mt-1">
              Une infrastructure hybride résiliente en 3 couches
            </h2>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {architectureSteps.map((arch) => (
              <div
                key={arch.step}
                className="p-5 rounded-2xl bg-[#faf9f6] border border-stone-200/80 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-black text-amber-800 bg-amber-100 px-2.5 py-1 rounded-lg">
                    ÉTAPE {arch.step}
                  </span>
                  <arch.icon className="w-5 h-5 text-stone-700" />
                </div>
                <h3 className="text-base font-bold text-stone-950">{arch.title}</h3>
                <p className="text-xs text-stone-600 leading-relaxed">{arch.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* BANDEAU D'APPEL À L'ACTION */}
        <div className="bg-stone-950 !text-white rounded-3xl p-8 sm:p-10 border border-stone-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <h2 className="text-2xl font-bold !text-white">
              Prêt à déployer WIMO dans votre flotte ou votre établissement ?
            </h2>
            <p className="text-sm text-stone-300">
              Testez immédiatement notre portail captif ou rejoignez le réseau des partenaires WIMO en RDC.
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-xs text-stone-400">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Installation rapide
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Revenus partagés transparents
              </span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto shrink-0">
            <Link
              to="/partenaires"
              className="px-6 py-3.5 rounded-xl bg-amber-600 hover:bg-amber-500 !text-white font-bold text-sm text-center transition flex items-center justify-center gap-2 shadow-lg"
            >
              <span className="!text-white">Devenir Partenaire</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              to="/connect?nas=TAXI_KIN_042"
              className="px-6 py-3.5 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-700 !text-white font-semibold text-sm text-center transition flex items-center justify-center gap-2"
            >
              <Smartphone className="w-4 h-4 text-amber-400" />
              <span className="!text-white">Simuler le Wi-Fi</span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
