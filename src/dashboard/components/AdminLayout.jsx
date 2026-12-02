import React, { useState } from 'react';
import { Ticket } from 'lucide-react';
import { Outlet, NavLink, Link, useNavigate } from 'react-router-dom';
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
} from 'lucide-react';

export default function AdminLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const navItems = [
    { name: 'Supervision Flotte', path: '/dashboard', icon: LayoutDashboard, end: true },
    { name: 'Partenaires & Sites', path: '/dashboard/clients', icon: Building2 },
    { name: 'Usagers & Sessions', path: '/dashboard/subscribers', icon: Users },
    { name: 'Mobile Money', path: '/dashboard/payments', icon: CreditCard },
    { name: 'Revenus & Commissions', path: '/dashboard/finance', icon: Wallet },
    { name: 'Facturation B2B', path: '/dashboard/invoices', icon: FileText },
    { name: 'Consommation Data', path: '/dashboard/analytics', icon: BarChart3 },
    // 2. Ajoutez cet élément dans votre liste de liens du menu latéral :
    { name: 'Tickets & QR Codes',path: '/admin/vouchers',icon: Ticket,},
    { name: 'Paramètres & Sécurité', path: '/dashboard/profile', icon: UserCog },
  ];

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

      {/* Sidebar Latérale (masquée à l'impression des QR Codes) */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-stone-950 text-stone-200 flex flex-col transition-transform duration-200 lg:static lg:translate-x-0 print:hidden ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-stone-800">
          <Link to="/" className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-amber-800/30 border border-amber-500/40 flex items-center justify-center text-amber-400">
              <Wifi className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold text-white tracking-tight block leading-none">WIMO ADMIN</span>
              <span className="text-[10px] text-amber-400 uppercase tracking-widest">RDC Control Center</span>
            </div>
          </Link>
          <button onClick={() => setSidebarOpen(false)} className="lg:hidden text-stone-400 hover:text-white">
            <X className="w-5 h-5" />
          </button>
        </div>

        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          {navItems.map((item) => (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.end}
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-medium transition ${
                  isActive
                    ? 'bg-amber-800 text-white font-semibold shadow-sm'
                    : 'text-stone-400 hover:bg-stone-900 hover:text-white'
                }`
              }
            >
              <item.icon className="w-4 h-4 shrink-0" />
              {item.name}
            </NavLink>
          ))}
        </nav>

        <div className="p-3 border-t border-stone-800 space-y-2">
          <Link
            to="/connect?nas=TAXI_KIN_042"
            className="flex items-center justify-center gap-2 w-full py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-amber-400 text-xs font-semibold border border-stone-800"
          >
            <QrCode className="w-3.5 h-3.5" /> Ouvrir Portail Captif
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center justify-center gap-2 w-full py-2 rounded-xl text-stone-400 hover:text-red-400 hover:bg-stone-900 text-xs font-medium transition"
          >
            <LogOut className="w-3.5 h-3.5" /> Déconnexion
          </button>
        </div>
      </aside>

      {/* Contenu Principal */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-stone-200 px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30 print:hidden">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(true)}
              className="lg:hidden p-2 rounded-lg text-stone-700 hover:bg-stone-100"
            >
              <Menu className="w-5 h-5" />
            </button>
            <h1 className="text-sm sm:text-base font-bold text-stone-950">
              Gestion des Infrastructures Wi-Fi
            </h1>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 font-semibold">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              Serveur RADIUS Actif
            </span>
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto print:p-0">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
