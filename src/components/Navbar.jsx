import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Wifi, Menu, X, QrCode, Shield } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Accueil', path: '/' },
    { name: 'Solutions Wi-Fi', path: '/services' },
    { name: 'À propos & Sécurité', path: '/about' },
    { name: 'Devenir Partenaire', path: '/partenaires' },
    { name: 'Contact', path: '/contact' },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Logo WIMO */}
        <Link to="/" className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-stone-950 flex items-center justify-center text-amber-500 shadow-sm">
            <Wifi className="w-5 h-5" />
          </div>
          <div>
            <span className="font-bold text-lg tracking-tight text-stone-950 block leading-none">WIMO</span>
            <span className="text-[10px] font-semibold uppercase tracking-widest text-amber-800">RDC Connect</span>
          </div>
        </Link>

        {/* Menu Desktop */}
        <nav className="hidden md:flex items-center gap-7">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm font-medium transition ${
                location.pathname === link.path
                  ? 'text-amber-800 font-semibold'
                  : 'text-stone-600 hover:text-stone-950'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Actions Desktop */}
        <div className="hidden md:flex items-center gap-3">
          <Link
            to="/connect?nas=TAXI_KIN_042"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 transition"
          >
            <QrCode className="w-4 h-4" /> Portail Wi-Fi
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-stone-950 text-white hover:bg-stone-800 transition"
          >
            <Shield className="w-3.5 h-3.5 text-amber-400" /> Espace Pro
          </Link>
        </div>

        {/* Bouton Menu Mobile */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-100"
          aria-label="Menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Menu Mobile Déroulant */}
      {open && (
        <div className="md:hidden bg-white border-b border-stone-200 px-4 pt-2 pb-5 space-y-2">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={`block px-3 py-2.5 rounded-xl text-sm font-medium ${
                location.pathname === link.path
                  ? 'bg-amber-50 text-amber-900 font-semibold'
                  : 'text-stone-700 hover:bg-stone-50'
              }`}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-3 grid grid-cols-2 gap-2 border-t border-stone-100">
            <Link
              to="/connect?nas=TAXI_KIN_042"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold bg-amber-800 text-white"
            >
              <QrCode className="w-4 h-4" /> Tester Portail
            </Link>
            <Link
              to="/login"
              onClick={() => setOpen(false)}
              className="flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-semibold bg-stone-950 text-white"
            >
              Espace Pro
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
