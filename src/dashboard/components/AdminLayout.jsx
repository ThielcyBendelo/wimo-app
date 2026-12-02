import React, { useState } from 'react';
import { Outlet, NavLink, Link, useNavigate, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Building2,
  Users,
  CreditCard,
  FileText,
  BarChart3,
  Wallet,
  UserCog,
  Wifi,
  LogOut,
  Menu,
  X,
  QrCode,
  Ticket,
  ShieldCheck,
  ExternalLink,
} from 'lucide-react';

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const navGroups = [
    {
      label: 'Opérations & Réseau',
      items: [
        { name: 'Supervision Flotte', path: '/dashboard', icon: LayoutDashboard, end: true },
        { name: 'Partenaires & Sites', path: '/dashboard/clients', icon: Building2 },
        { name: 'Usagers & Sessions', path: '/dashboard/subscribers', icon: Users },
        { name: 'Tickets & QR Codes', path: '/dashboard/vouchers', icon: Ticket },
      ],
    },
    {
      label: 'Finances & Données',
      items: [
        { name: 'Mobile Money', path: '/dashboard/payments', icon: CreditCard },
        { name: 'Revenus & Commissions', path: '/dashboard/finance', icon: Wallet },
        { name: 'Facturation B2B', path: '/dashboard/invoices', icon: FileText },
        { name: 'Consommation Data', path: '/dashboard/analytics', icon: BarChart3 },
      ],
    },
    {
      label: 'Système',
      items: [{ name: 'Paramètres & Sécurité', path: '/dashboard/profile', icon: UserCog }],
    },
  ];

  // Trouver le titre dynamique de la page active
  const allItems = navGroups.flatMap((g) => g.items);
  const currentItem =
    allItems.find((item) =>
      item.end ? location.pathname === item.path : location.pathname.startsWith(item.path)
    ) || allItems[0];

  const handleLogout = () => {
    localStorage.removeItem('wimo_admin_token');
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900 flex">
      {/* Overlay Mobile */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 z-40 bg-stone-950/60 backdrop-blur-xs lg:hidden print:hidden"
        />
      )}

      {/* Sidebar Latérale (masquée à l'impression des QR Codes & Tickets) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-stone-950 text-stone-200 flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 print:hidden ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Logo Admin */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-stone-800/80">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-800/30 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Wifi className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold !text-white tracking-tight block leading-none">
                WIMO ADMIN
              </span>
              <span className="text-[10px] text-amber-400 uppercase tracking-widest">
                RDC Control Center
              </span>
            </div>
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            className="lg:hidden text-stone-400 hover:text-white p-1"
            aria-label="Fermer le menu"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation structurée par groupes */}
        <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
          {navGroups.map((group) => (
            <div key={group.label} className="space-y-1">
              <p className="px-3.5 text-[10px] font-bold uppercase tracking-wider text-stone-500 mb-1.5">
                {group.label}
              </p>
              {group.items.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition ${
                      isActive
                        ? 'bg-amber-800 !text-white font-semibold shadow-sm'
                        : 'text-stone-400 hover:bg-stone-900 hover:!text-white'
                    }`
                  }
                >
                  <item.icon className="w-4 h-4 shrink-0" />
                  <span>{item.name}</span>
                </NavLink>
              ))}
            </div>
          ))}
        </nav>

        {/* Actions bas de sidebar */}
        <div className="p-3 border-t border-stone-800/80 space-y-2">
          <Link
            to="/connect?nas=TAXI_KIN_042"
            className="flex items-center justify-center gap-2 w-full py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 !text-amber-400 text-xs font-semibold border border-stone-800 transition"
          >
            <QrCode className="w-3.5 h-3.5" />
            <span>Ouvrir Portail Captif</span>
          </Link>

          <Link
            to="/"
            className="flex items-center justify-center gap-1.5 w-full py-2 rounded-xl text-stone-400 hover:!text-white hover:bg-stone-900 text-xs font-medium transition"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Voir le site public</span>
          </Link>

          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full py-2 rounded-xl text-stone-400 hover:text-red-400 hover:bg-stone-900 text-xs font-medium transition"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Déconnexion</span>
          </button>
        </div>
      </aside>

      {/* Contenu Principal */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* En-tête supérieur (masqué à l'impression) */}
        <header className="h-16 bg-white border-b border-stone-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 print:hidden">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-100"
              aria-label="Ouvrir le menu"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-sm sm:text-base font-bold text-stone-950 leading-tight">
                {currentItem.name}
              </h1>
              <p className="hidden sm:block text-[11px] text-stone-500">
                Gestion des Infrastructures Wi-Fi WIMO RDC
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 text-xs">
            <span className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-stone-100 text-stone-700 border border-stone-200 font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-amber-800" />
              Admin Kinshasa
            </span>
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              RADIUS Actif
            </span>
          </div>
        </header>

        {/* Zone d'affichage des pages du tableau de bord */}
        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto print:p-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
