import React from 'react';
import { Link } from 'react-router-dom';
import { Wifi, QrCode, ShieldCheck, MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-stone-950 text-stone-300 border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Colonne 1 : Identité */}
          <div className="space-y-3">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-amber-800/30 border border-amber-500/40 flex items-center justify-center text-amber-400">
                <Wifi className="w-5 h-5" />
              </div>
              <div>
                <span className="font-bold text-lg text-white block leading-none">WIMO</span>
                <span className="text-[10px] font-semibold uppercase tracking-widest text-amber-400">
                  RDC Connect
                </span>
              </div>
            </Link>
            <p className="text-xs text-stone-400 leading-relaxed">
              Infrastructure d'accès Wi-Fi sécurisé à bord des transports publics, taxis, écoles, universités et institutions en République Démocratique du Congo.
            </p>
          </div>

          {/* Colonne 2 : Navigation */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Navigation
            </h3>
            <ul className="space-y-2 text-xs text-stone-400">
              <li><Link to="/" className="hover:text-amber-400 transition">Accueil</Link></li>
              <li><Link to="/services" className="hover:text-amber-400 transition">Solutions Wi-Fi</Link></li>
              <li><Link to="/about" className="hover:text-amber-400 transition">Sécurité & Conformité</Link></li>
              <li><Link to="/partenaires" className="hover:text-amber-400 transition">Devenir Partenaire</Link></li>
            </ul>
          </div>

          {/* Colonne 3 : Accès Rapide Usagers */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Espace Usagers & Pro
            </h3>
            <ul className="space-y-2 text-xs text-stone-400">
              <li>
                <Link to="/connect?nas=TAXI_KIN_042" className="inline-flex items-center gap-1.5 text-amber-400 hover:underline">
                  <QrCode className="w-3.5 h-3.5" /> Portail Connexion Wi-Fi
                </Link>
              </li>
              <li><Link to="/paiement" className="hover:text-amber-400 transition">Recharger un Pass Mobile Money</Link></li>
              <li><Link to="/login" className="hover:text-amber-400 transition">Connexion Dashboard Partenaire</Link></li>
              <li><Link to="/contact" className="hover:text-amber-400 transition">Support Technique</Link></li>
            </ul>
          </div>

          {/* Colonne 4 : Contact RDC */}
          <div>
            <h3 className="text-xs font-bold uppercase tracking-wider text-white mb-3">
              Contact & Déploiement
            </h3>
            <ul className="space-y-2.5 text-xs text-stone-400">
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0" />
                <span>Kinshasa, Rép. Dém. du Congo</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-amber-500 shrink-0" />
                <span>+243 81 000 0000</span>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-amber-500 shrink-0" />
                <span>contact@wimo.cd</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Barre inférieure */}
        <div className="mt-10 pt-6 border-t border-stone-800 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-stone-500">
          <p>© {new Date().getFullYear()} WIMO Infrastructure RDC. Tous droits réservés.</p>
          <span className="inline-flex items-center gap-1.5 text-stone-400">
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
            Réseau chiffré • Compatible M-Pesa, Airtel, Orange & Afrimoney
          </span>
        </div>
      </div>
    </footer>
  );
}
