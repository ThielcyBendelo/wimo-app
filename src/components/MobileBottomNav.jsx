import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  Home,
  Layers,
  QrCode,
  Handshake,
  Menu,
  X,
  ShieldCheck,
  PhoneCall,
  Lock,
  ArrowUpRight,
} from 'lucide-react';

export default function MobileBottomNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  // Masquer la barre sur le portail captif pur (/connect) ou l'espace admin (/admin)
  if (location.pathname.startsWith('/connect') || location.pathname.startsWith('/admin')) {
    return null;
  }

  if (
  location.pathname.startsWith('/connect') ||
  location.pathname.startsWith('/dashboard')
) {
  return null;
}


  const isActive = (path) => location.pathname === path;

  return (
    <>
      {/* TIROIR DE MENU SECONDAIRE (S'ouvre au-dessus de la barre quand on clique sur "Plus") */}
      {menuOpen && (
        <div
          onClick={() => setMenuOpen(false)}
          className="md:hidden fixed inset-0 z-40 bg-stone-950/60 backdrop-blur-xs flex items-end pb-24 px-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md mx-auto bg-white rounded-3xl p-5 shadow-2xl border border-stone-200 space-y-3"
          >
            <div className="flex items-center justify-between border-b border-stone-100 pb-2.5">
              <span className="text-xs font-extrabold uppercase tracking-wider text-stone-400">
                Navigation WIMO RDC
              </span>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="p-1.5 rounded-full bg-stone-100 text-stone-600 hover:bg-stone-200"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <Link
              to="/about"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between p-3 rounded-2xl bg-stone-50 hover:bg-amber-50 border border-stone-200/70 transition"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-amber-100 text-amber-800">
                  <ShieldCheck className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-stone-900">À propos & Sécurité</p>
                  <p className="text-[11px] text-stone-500">Isolation client & chiffrement</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-stone-400" />
            </Link>

            <Link
              to="/contact"
              onClick={() => setMenuOpen(false)}
              className="flex items-center justify-between p-3 rounded-2xl bg-stone-50 hover:bg-amber-50 border border-stone-200/70 transition"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-xl bg-stone-200 text-stone-800">
                  <PhoneCall className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-sm font-bold text-stone-900">Contact & Assistance</p>
                  <p className="text-[11px] text-stone-500">Déployer un boîtier à Kinshasa / RDC</p>
                </div>
              </div>
              <ArrowUpRight className="w-4 h-4 text-stone-400" />
            </Link>

            <Link
              to="/login"
              onClick={() => setMenuOpen(false)}
              className="w-full py-3.5 rounded-2xl bg-stone-950 !text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md"
            >
              <Lock className="w-4 h-4 text-amber-400" /> Connexion Espace Pro / Partenaire
            </Link>
          </div>
        </div>
      )}

      {/* BARRE DE NAVIGATION INFÉRIEURE FLOTTANTE (STYLE PILULE MODERNE) */}
      <nav
        aria-label="Navigation mobile"
        className="md:hidden print:hidden fixed bottom-3 left-3 right-3 z-50 max-w-md mx-auto"
      >
        <div className="bg-stone-950/95 backdrop-blur-lg border border-stone-800 rounded-2xl shadow-[0_10px_30px_rgba(0,0,0,0.35)] px-2 h-16 grid grid-cols-5 items-center relative">
          {/* 1. Accueil */}
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className={`flex flex-col items-center justify-center gap-1 py-1 transition ${
              isActive('/') ? 'text-amber-400' : 'text-stone-400 hover:text-white'
            }`}
          >
            <Home className={`w-5 h-5 ${isActive('/') ? 'stroke-[2.5px]' : ''}`} />
            <span className="text-[10px] font-semibold">Accueil</span>
          </Link>

          {/* 2. Solutions */}
          <Link
            to="/services"
            onClick={() => setMenuOpen(false)}
            className={`flex flex-col items-center justify-center gap-1 py-1 transition ${
              isActive('/services') ? 'text-amber-400' : 'text-stone-400 hover:text-white'
            }`}
          >
            <Layers className={`w-5 h-5 ${isActive('/services') ? 'stroke-[2.5px]' : ''}`} />
            <span className="text-[10px] font-semibold">Solutions</span>
          </Link>

          {/* 3. Bouton Central Surélevé : Accès Wi-Fi QR */}
          <div className="flex flex-col items-center justify-center -mt-7">
            <Link
              to="/connect?nas=TAXI_KIN_042"
              onClick={() => setMenuOpen(false)}
              className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-amber-600 to-amber-400 border-4 border-stone-950 shadow-lg flex items-center justify-center text-stone-950 active:scale-95 transition"
              aria-label="Portail Wi-Fi QR Code"
            >
              <QrCode className="w-6 h-6 stroke-[2.5px]" />
            </Link>
            <span className="text-[10px] font-bold text-amber-400 mt-0.5">Wi-Fi QR</span>
          </div>

          {/* 4. Partenaires */}
          <Link
            to="/partenaires"
            onClick={() => setMenuOpen(false)}
            className={`flex flex-col items-center justify-center gap-1 py-1 transition ${
              isActive('/partenaires') ? 'text-amber-400' : 'text-stone-400 hover:text-white'
            }`}
          >
            <Handshake className={`w-5 h-5 ${isActive('/partenaires') ? 'stroke-[2.5px]' : ''}`} />
            <span className="text-[10px] font-semibold">Partenaires</span>
          </Link>

          {/* 5. Plus / Menu */}
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            className={`flex flex-col items-center justify-center gap-1 py-1 transition ${
              menuOpen || isActive('/about') || isActive('/contact')
                ? 'text-amber-400'
                : 'text-stone-400 hover:text-white'
            }`}
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            <span className="text-[10px] font-semibold">Plus</span>
          </button>
        </div>
      </nav>
    </>
  );
}
