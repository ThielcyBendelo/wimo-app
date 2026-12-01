import React from 'react';
import { Link } from 'react-router-dom';
import { Wifi, Server, Lock, BarChart3, Check } from 'lucide-react';
import Navbar from '../components/Navbar';

export default function ServicesPage() {
  const solutions = [
    {
      badge: 'Mobilité Urbaine',
      title: 'WIMO Transit (Taxis, Bus, Transco)',
      price: 'Partage de revenus jusqu’à 20%',
      features: [
        'Boîtier 4G/5G anti-vibrations avec batterie de secours 8h',
        'Autocollants QR Code haute résistance fournis',
        'Portail ultra-léger (< 150 Ko) compatible tous smartphones',
        'Suivi GPS et consommation data en temps réel',
      ],
    },
    {
      badge: 'Éducation & Campus',
      title: 'WIMO Campus (Écoles & Universités)',
      price: 'Déploiement sur mesure',
      features: [
        'Authentification par numéro matricule étudiant / enseignant',
        'Serveur de cache local (cours PDF & vidéos sans consommer de data)',
        'Filtrage DNS (blocage sites inappropriés & malveillants)',
        'Quotas horaires et bande passante équitable par utilisateur',
      ],
    },
    {
      badge: 'Secteur Public & Privé',
      title: 'WIMO Institution & Entreprise',
      price: 'Licence & Maintenance managée',
      features: [
        'Accès visiteurs sécurisé via QR Code à durée limitée',
        'Isolation stricte du réseau invité et du réseau administratif',
        'Journaux de connexion chiffrés (conformité télécoms RDC)',
        'Tunnel VPN sécurisé et supervision 24/7',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900">
      <Navbar />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="max-w-2xl mb-12">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-800">Nos Offres & Infrastructures</span>
          <h1 className="text-3xl sm:text-4xl font-bold text-stone-950 mt-2">
            Des solutions Wi-Fi conçues pour les réalités du terrain en RDC
          </h1>
          <p className="text-sm sm:text-base text-stone-600 mt-3">
            Optimisation de la bande passante, tolérance aux coupures électriques et intégration native du Mobile Money.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {solutions.map((sol) => (
            <div key={sol.title} className="bg-white rounded-3xl p-7 border border-stone-200 shadow-sm flex flex-col justify-between">
              <div>
                <span className="inline-block px-3 py-1 rounded-full text-xs font-semibold bg-amber-900/10 text-amber-900 mb-4">
                  {sol.badge}
                </span>
                <h2 className="text-xl font-bold text-stone-950">{sol.title}</h2>
                <p className="text-sm font-semibold text-amber-800 mt-1 mb-6">{sol.price}</p>
                <ul className="space-y-3 mb-8">
                  {sol.features.map((feat) => (
                    <li key={feat} className="flex items-start gap-2.5 text-sm text-stone-600">
                      <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to="/partenaires"
                className="w-full py-3 rounded-xl bg-stone-950 hover:bg-stone-800 text-white text-center text-sm font-semibold transition"
              >
                Demander un déploiement
              </Link>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
