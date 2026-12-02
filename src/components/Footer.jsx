import React from 'react';
import { Link } from 'react-router-dom';
import {
  Wifi,
  QrCode,
  ShieldCheck,
  MapPin,
  Phone,
  Mail,
  Bus,
  GraduationCap,
  Building2,
  ArrowUpRight,
} from 'lucide-react';

export default function Footer() {
  return (
    <footer className="hidden md:block print:hidden bg-stone-950 text-stone-300 border-t border-stone-800/80">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 pt-12 pb-8">
        {/* Bandeau supérieur : Accès direct aux 3 environnements WIMO */}
        <div className="pb-10 mb-10 border-b border-stone-800/80 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-[11px] font-semibold text-emerald-400 mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Infrastructure Réseau Active en RDC
            </span>
            <h2 className="text-xl font-bold text-white tracking-tight">
              Connectivité Wi-Fi sécurisée par QR Code, partout où vous allez.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <Link
              to="/connect?nas=TAXI_KIN_042"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-xs font-semibold text-stone-200 transition"
            >
              <Bus className="w-3.5 h-3.5 text-amber-400" /> Démo Transport
            </Link>
            <Link
              to="/connect?nas=UNIKIN_SCIENCES"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 border border-stone-800 text-xs font-semibold text-stone-200 transition"
            >
              <GraduationCap className="w-3.5 h-3.5 text-amber-400" /> Démo Campus
            </Link>
            <Link
              to="/connect?nas=INST_BANQUE_01"
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-amber-700 hover:bg-amber-600 !text-white text-xs font-semibold transition shadow-sm"
            >
              <Building2 className="w-3.5 h-3.5" /> Démo Institution
            </Link>
          </div>
        </div>

        {/* Grille principale (4 colonnes) */}
        <div className="grid grid-cols-4 gap-8">
          {/* Colonne 1 : Identité */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2.5 group">
              <div className="w-10 h-10 rounded-xl bg-amber-800/20 border border-amber-500/30 flex items-center justify-center text-amber-400 group-hover:scale-105 transition">
                <Wifi className="w-5 h-5" />
              </div>
              <div>
                <span className="font-extrabold text-lg text-white block leading-none tracking-tight">
                  WIMO
                </span>
                <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
                  RDC Connect
                </span>
              </div>
            </Link>
            <p className="text-xs text-stone-400 leading-relaxed">
              Architecture Wi-Fi nouvelle génération à bord des transports publics, taxis, écoles, universités et institutions de la République Démocratique du Congo.
            </p>
          </div>

          {/* Colonne 2 : Plateforme */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Plateforme
            </h3>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <Link to="/" className="hover:text-amber-400 transition">
                  Accueil
                </Link>
              </li>
              <li>
                <Link to="/services" className="hover:text-amber-400 transition">
                  Solutions Wi-Fi & Tarifs
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-amber-400 transition">
                  Sécurité & Isolation Client
                </Link>
              </li>
              <li>
                <Link to="/partenaires" className="hover:text-amber-400 transition">
                  Devenir Partenaire Flotte / Campus
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 3 : Espace Usagers & Pro */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Espace Usagers & Pro
            </h3>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li>
                <Link
                  to="/connect?nas=TAXI_KIN_042"
                  className="inline-flex items-center gap-1.5 text-amber-400 font-semibold hover:underline"
                >
                  <QrCode className="w-3.5 h-3.5" /> Portail Connexion Wi-Fi
                </Link>
              </li>
              <li>
                <Link to="/paiement" className="hover:text-amber-400 transition">
                  Recharger un Pass Mobile Money
                </Link>
              </li>
              <li>
                <Link
                  to="/login"
                  className="inline-flex items-center gap-1 hover:text-amber-400 transition"
                >
                  Dashboard Partenaire <ArrowUpRight className="w-3 h-3" />
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber-400 transition">
                  Support Technique 24/7
                </Link>
              </li>
            </ul>
          </div>

          {/* Colonne 4 : Contact RDC */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-4">
              Contact & Déploiement
            </h3>
            <ul className="space-y-3 text-xs text-stone-400">
              <li className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>Kinshasa, République Démocratique du Congo</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <span>+243 81 000 0000</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <span>contact@wimo.cd</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Barre inférieure : Copyright & Moyens de paiement */}
        <div className="mt-10 pt-6 border-t border-stone-800/80 flex items-center justify-between text-[11px] text-stone-500">
          <p>© {new Date().getFullYear()} WIMO Infrastructure RDC. Tous droits réservés.</p>

          <div className="flex items-center gap-4">
            <span className="inline-flex items-center gap-1.5 text-stone-400">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              Isolation Client & Chiffrement WPA2/WPA3
            </span>
            <div className="flex items-center gap-1.5">
              {['M-Pesa', 'Airtel Money', 'Orange Money', 'Afrimoney'].map((op) => (
                <span
                  key={op}
                  className="px-2 py-0.5 rounded bg-stone-900 border border-stone-800 text-[10px] font-medium text-stone-400"
                >
                  {op}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
