import React from 'react';
import { ShieldCheck, Lock, Server, EyeOff } from 'lucide-react';
import Navbar from '../components/Navbar';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900">
      <Navbar />
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-14 space-y-12">
        <div className="space-y-4">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-800">Architecture & Confiance</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-stone-950">
            Démocratiser l'accès Internet sécurisé en République Démocratique du Congo
          </h1>
          <p className="text-base text-stone-600 leading-relaxed">
            WIMO est né d'un constat simple : la connectivité mobile reste coûteuse et instable lors des déplacements quotidiens et sur les campus universitaires. Notre mission est d'offrir un accès Wi-Fi fiable, instantané et hautement sécurisé grâce à une architecture réseau de pointe.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 gap-6">
          {[
            {
              icon: EyeOff,
              title: 'Isolation stricte des usagers (AP Isolation)',
              desc: 'Chaque smartphone connecté dans un taxi ou un auditoire est totalement isolé des autres appareils pour bloquer toute tentative d’intrusion.',
            },
            {
              icon: Lock,
              title: 'Tunnels chiffrés de bout en bout',
              desc: 'Tous nos boîtiers communiquent avec nos serveurs centraux via des tunnels VPN chiffrés (WireGuard / Tailscale) protégeant les transactions.',
            },
            {
              icon: ShieldCheck,
              title: 'Conformité légale RDC',
              desc: 'Vérification systématique par OTP mobile ou matricule institutionnel garantissant la traçabilité réglementaire des sessions.',
            },
            {
              icon: Server,
              title: 'Gestion intelligente du débit',
              desc: 'Contrôle dynamique par protocole RADIUS empêchant la saturation du réseau par les téléchargements lourds en arrière-plan.',
            },
          ].map((item) => (
            <div key={item.title} className="p-6 bg-white rounded-2xl border border-stone-200">
              <item.icon className="w-6 h-6 text-amber-800 mb-3" />
              <h2 className="text-base font-bold text-stone-950 mb-1.5">{item.title}</h2>
              <p className="text-sm text-stone-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
