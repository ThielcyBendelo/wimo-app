import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  Wifi,
  Menu,
  X,
  QrCode,
  Shield,
  Search,
  Bus,
  GraduationCap,
  Building2,
  Ticket,
  CreditCard,
  ArrowRight,
  Sparkles,
} from 'lucide-react';

// Catalogue complet des services, forfaits et portails WIMO pour la recherche instantanée
const WIMO_CATALOG = [
  {
    title: 'Pass Trajet Express (45 min)',
    category: 'Forfait Transport',
    description: 'Connexion haut débit à bord des taxis et bus (500 FC)',
    path: '/connect?nas=TAXI_KIN_042',
    icon: Bus,
  },
  {
    title: 'Pass Roaming 24h (Multi-Véhicules)',
    category: 'Forfait Illimité',
    description: 'Utilisable dans tous les bus et taxis partenaires WIMO',
    path: '/connect?nas=TAXI_KIN_042',
    icon: Wifi,
  },
  {
    title: 'Pass Étudiant & Campus',
    category: 'Éducation',
    description: 'Accès Wi-Fi universitaire + Intranet gratuit (UNIKIN, UNILU, UCC)',
    path: '/connect?nas=UNIKIN_SCIENCES',
    icon: GraduationCap,
  },
  {
    title: 'Portail Visiteur Entreprise & Institution',
    category: 'Sécurité B2B',
    description: 'Badge QR temporaire avec isolation totale du réseau interne',
    path: '/connect?nas=INST_BANQUE_01',
    icon: Building2,
  },
  {
    title: 'Wi-Fi Transport Public & Taxis',
    category: 'Solution Embarquée',
    description: 'Équiper votre flotte de véhicules avec partage de revenus automatique',
    path: '/services',
    icon: Bus,
  },
  {
    title: 'Wi-Fi Écoles & Universités',
    category: 'Solution Sur Site',
    description: 'Couverture campus, filtrage pédagogique et portail étudiant',
    path: '/services',
    icon: GraduationCap,
  },
  {
    title: 'Tickets Prépayés (Vouchers Cash)',
    category: 'Service',
    description: 'Activer un code ticket acheté auprès d’un receveur ou d’une cantine',
    path: '/connect?nas=TAXI_KIN_042',
    icon: Ticket,
  },
  {
    title: 'Rechargement Mobile Money',
    category: 'Paiement RDC',
    description: 'Payer via M-Pesa, Airtel Money, Orange Money ou Afrimoney',
    path: '/paiement',
    icon: CreditCard,
  },
  {
    title: 'Devenir Partenaire WIMO RDC',
    category: 'Partenariat B2B',
    description: 'Inscrire votre flotte, école ou institution et générer des revenus',
    path: '/partenaires',
    icon: Sparkles,
  },
  {
    title: 'Sécurité Réseau & Isolation Client',
    category: 'Infrastructure',
    description: 'Architecture chiffrée, protection des données et conformité',
    path: '/about',
    icon: Shield,
  },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');

  const location = useLocation();
  const navigate = useNavigate();
  const searchInputRef = useRef(null);

  const links = [
    { name: 'Accueil', path: '/' },
    { name: 'Solutions Wi-Fi', path: '/services' },
    { name: 'À propos & Sécurité', path: '/about' },
    { name: 'Devenir Partenaire', path: '/partenaires' },
    { name: 'Contact', path: '/contact' },
  ];

  // Bloquer le scroll de la page arrière quand le menu plein écran ou la recherche est ouvert
  useEffect(() => {
    if (menuOpen || searchOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen, searchOpen]);

  // Focus automatique sur l'input à l'ouverture de la modale de recherche
  useEffect(() => {
    if (searchOpen) {
      setTimeout(() => searchInputRef.current?.focus(), 80);
    } else {
      setQuery('');
    }
  }, [searchOpen]);

  // Filtrage intelligent dès la première lettre (priorité à "commence par")
  const trimmedQuery = query.trim().toLowerCase();
  const filteredResults = trimmedQuery
    ? [
        // 1. Priorité stricte : titres qui commencent par les lettres saisies
        ...WIMO_CATALOG.filter((item) => item.title.toLowerCase().startsWith(trimmedQuery)),
        // 2. Complément : catégories ou titres contenant le mot-clé (sans doublons)
        ...WIMO_CATALOG.filter(
          (item) =>
            !item.title.toLowerCase().startsWith(trimmedQuery) &&
            (item.category.toLowerCase().startsWith(trimmedQuery) ||
              item.title.toLowerCase().includes(trimmedQuery))
        ),
      ]
    : WIMO_CATALOG.slice(0, 5); // Suggestions populaires avant saisie

  const handleSelectResult = (path) => {
    setSearchOpen(false);
    setMenuOpen(false);
    navigate(path);
  };

  return (
    <>
      {/* 1. BARRE SUPÉRIEURE STICKY */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-stone-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
          {/* Logo WIMO */}
          <Link to="/" className="flex items-center gap-2.5 shrink-0">
            <div className="w-9 h-9 rounded-xl bg-stone-950 flex items-center justify-center text-amber-500 shadow-sm">
              <Wifi className="w-5 h-5" />
            </div>
            <div>
              <span className="font-extrabold text-lg tracking-tight text-stone-950 block leading-none">
                WIMO
              </span>
              <span className="text-[10px] font-bold uppercase tracking-widest text-amber-800">
                RDC Connect
              </span>
            </div>
          </Link>

                    {/* BARRE DE RECHERCHE EXTERNE (Icône seule sur Mobile • Barre complète sur Desktop) */}
          <button
            type="button"
            onClick={() => setSearchOpen(true)}
            aria-label="Rechercher un pass ou service"
            className="p-2.5 md:px-3.5 md:py-2 md:flex-1 md:max-w-xs lg:max-w-sm flex items-center justify-center md:justify-between gap-2 rounded-xl bg-stone-100 hover:bg-stone-200/70 border border-stone-200/80 text-stone-700 md:text-stone-500 transition text-left"
          >
            <span className="flex items-center gap-2 truncate">
              <Search className="w-5 h-5 md:w-4 md:h-4 text-amber-800 shrink-0" />
              <span className="hidden md:inline text-sm truncate">Rechercher un pass, service...</span>
            </span>
            <kbd className="hidden lg:inline-block px-1.5 py-0.5 text-[10px] font-semibold text-stone-400 bg-white rounded border border-stone-200">
              RDC
            </kbd>
          </button>


                  {/* Menu Desktop — Une seule rangée fluide sans retour à la ligne */}
        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          {links.map((link) => {
            const active = location.pathname === link.path;
            return (
              <Link
                key={link.path}
                to={link.path}
                className={`text-sm font-medium whitespace-nowrap transition relative py-1 ${
                  active
                    ? 'text-amber-800 font-bold'
                    : 'text-stone-600 hover:text-stone-950'
                }`}
              >
                {link.name}
                {active && (
                  <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-amber-800 rounded-full" />
                )}
              </Link>
            );
          })}
        </nav>


          {/* Actions Desktop */}
          <div className="hidden md:flex items-center gap-2.5 shrink-0">
            <Link
              to="/connect?nas=TAXI_KIN_042"
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-50 text-amber-900 border border-amber-200 hover:bg-amber-100 transition"
            >
              <QrCode className="w-4 h-4" /> Portail Wi-Fi
            </Link>
            <Link
              to="/login"
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-stone-950 !text-white hover:bg-stone-800 transition"
            >
              <Shield className="w-3.5 h-3.5 text-amber-400" /> Espace Pro
            </Link>
          </div>

          {/* Bouton Menu Mobile */}
          <button
            type="button"
            onClick={() => setMenuOpen(true)}
            className="lg:hidden p-2.5 rounded-xl bg-stone-950 !text-white hover:bg-stone-800 transition shrink-0"
            aria-label="Ouvrir le menu"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* 2. MENU MOBILE PLEIN ÉCRAN (z-[70] : Masque totalement la MobileBottomNav) */}
      {menuOpen && (
        <div className="lg:hidden fixed inset-0 z-[70] bg-stone-950 !text-white flex flex-col justify-between p-6 overflow-y-auto">
          {/* En-tête du menu plein écran */}
          <div>
            <div className="flex items-center justify-between pb-6 border-b border-stone-800">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center text-amber-400">
                  <Wifi className="w-5 h-5" />
                </div>
                <div>
                  <span className="font-extrabold text-lg tracking-tight !text-white block leading-none">
                    WIMO
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest text-amber-400">
                    Navigation Complète
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="p-2.5 rounded-xl bg-stone-900 border border-stone-800 text-stone-300 hover:text-white"
                aria-label="Fermer le menu"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Liens de navigation grands formats */}
            <nav className="mt-6 space-y-2">
              {links.map((link) => {
                const active = location.pathname === link.path;
                return (
                  <Link
                    key={link.path}
                    to={link.path}
                      onClick={() => setMenuOpen(false)}
                      className={`flex items-center justify-between px-4 py-4 rounded-2xl text-base font-bold transition ${
                        active
                          ? 'bg-amber-600 !text-white shadow-lg'
                          : 'bg-stone-900/70 text-stone-200 hover:bg-stone-900 border border-stone-800/80'
                      }`}
                    >
                      <span>{link.name}</span>
                      <ArrowRight className={`w-4 h-4 ${active ? 'text-white' : 'text-stone-500'}`} />
                    </Link>
                  );
                })}
              </nav>

              {/* Actions rapides en bas du menu plein écran */}
              <div className="pt-4 border-t border-stone-800 space-y-2.5">
                <Link
                  to="/connect?nas=TAXI_KIN_042"
                  onClick={() => setMenuOpen(false)}
                  className="w-full py-3.5 rounded-2xl bg-amber-600 hover:bg-amber-500 !text-white font-bold text-sm flex items-center justify-center gap-2 shadow-lg"
                >
                  <QrCode className="w-4 h-4" /> Ouvrir le Portail Wi-Fi QR
                </Link>
                <Link
                  to="/login"
                  onClick={() => setMenuOpen(false)}
                  className="w-full py-3.5 rounded-2xl bg-stone-900 hover:bg-stone-800 border border-stone-700 !text-white font-bold text-sm flex items-center justify-center gap-2"
                >
                  <Shield className="w-4 h-4 text-amber-400" /> Connexion Espace Pro / Partenaire
                </Link>
              </div>
            </div>
          </div>
      )}

      {/* 3. MODALE DE RECHERCHE PLEIN ÉCRAN (z-[80] + Anti-zoom mobile text-base 16px) */}
      {searchOpen && (
        <div className="fixed inset-0 z-[80] bg-white flex flex-col">
          {/* Barre de saisie supérieure (fontSize: 16px empêche tout zoom automatique sur iOS/Android) */}
          <div className="border-b border-stone-200 px-4 py-3 flex items-center gap-3 max-w-3xl w-full mx-auto">
            <Search className="w-5 h-5 text-amber-700 shrink-0" />
            <input
              ref={searchInputRef}
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tapez une lettre (ex: P, W, U, T)..."
              style={{ fontSize: '16px' }}
              className="flex-1 bg-transparent text-base font-medium text-stone-950 placeholder:text-stone-400 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-xs font-semibold text-stone-400 hover:text-stone-700 px-2 py-1"
              >
                Effacer
              </button>
            )}
            <button
              type="button"
              onClick={() => setSearchOpen(false)}
              className="p-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700"
              aria-label="Fermer la recherche"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Liste des résultats instantanés */}
          <div className="flex-1 overflow-y-auto px-4 py-5 max-w-3xl w-full mx-auto">
            <p className="text-[11px] font-bold uppercase tracking-wider text-stone-400 mb-3">
              {trimmedQuery
                ? `${filteredResults.length} résultat(s) pour « ${query} »`
                : 'Services & Forfaits populaires'}
            </p>

            {filteredResults.length > 0 ? (
              <div className="space-y-2.5">
                {filteredResults.map((item, idx) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => handleSelectResult(item.path)}
                      className="w-full text-left p-4 rounded-2xl bg-stone-50 hover:bg-amber-50 border border-stone-200/80 hover:border-amber-300 transition flex items-center justify-between gap-3 group"
                    >
                      <div className="flex items-center gap-3.5">
                        <div className="w-10 h-10 rounded-xl bg-white border border-stone-200 flex items-center justify-center text-amber-800 shrink-0 group-hover:bg-amber-600 group-hover:text-white transition">
                          <Icon className="w-5 h-5" />
                        </div>
                        <div>
                          <span className="text-[10px] font-bold uppercase tracking-wider text-amber-800 block">
                            {item.category}
                          </span>
                          <p className="font-bold text-sm text-stone-900">{item.title}</p>
                          <p className="text-xs text-stone-500">{item.subtitle}</p>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-stone-400 group-hover:text-amber-800 shrink-0 transition" />
                    </button>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12 space-y-2">
                <p className="text-sm font-bold text-stone-800">
                  Aucun service commençant par « {query} »
                </p>
                <p className="text-xs text-stone-500">
                  Essayez une autre lettre (ex : <strong>P</strong> pour Pass, <strong>W</strong> pour Wi-Fi, <strong>U</strong> pour Université, <strong>T</strong> pour Ticket).
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </>
  );
}
