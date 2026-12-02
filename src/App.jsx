import React, { Suspense, lazy, useState } from 'react';
import { Routes, Route, useLocation, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import ScrollToTop from './components/ScrollToTop';

import { ThemeProvider } from './contexts/ThemeContext.jsx';
import PrivateRoute from './components/PrivateRoute';
import ProfessionalSplashScreen from './components/ProfessionalSplashScreen';
import VoucherGenerator from './pages/VoucherGenerator';
import MobileBottomNav from './components/MobileBottomNav';
import Footer from './components/Footer';

// --- 1. PORTAIL CAPTIF (Chargement immédiat après scan du QR Code) ---
import CaptivePortal from './components/CaptivePortal';

// --- 2. PAGES ESSENTIELLES DE LA PLATEFORME WIMO ---
const Home = lazy(() => import('./pages/Home')); // Présentation & Offres (Transports, Écoles, Institutions)
const ServicesPage = lazy(() => import('./pages/ServicesPage')); // Solutions Wi-Fi embarqué & sur site
const AboutPage = lazy(() => import('./pages/AboutPage')); // À propos de WIMO RDC & Sécurité réseau
const ContactPage = lazy(() => import('./pages/ContactPage')); // Demande de déploiement / Devis B2B
const PaymentPage = lazy(() => import('./pages/PaymentPage')); // Paiement Mobile Money & Renouvellement Pass
const ClientRegistrationPage = lazy(() => import('./pages/ClientRegistrationPage')); // Enregistrement Partenaires (Flottes, Écoles)

// --- 3. AUTHENTIFICATION ---
const SecureLogin = lazy(() => import('./components/SecureLogin'));
const SecureRegister = lazy(() => import('./components/SecureRegister'));

// --- 4. DASHBOARD D'ADMINISTRATION & GESTION DE FLOTTE WI-FI ---
const AdminLayout = lazy(() => import('./dashboard/components/AdminLayout'));
const AdminHome = lazy(() => import('./dashboard/AdminHome')); // Vue globale : Boîtiers en ligne, sessions actives
const Clients = lazy(() => import('./dashboard/Clients')); // Gestion des partenaires (Taxis, Universités, Institutions)
const Subscribers = lazy(() => import('./dashboard/Subscribers')); // Usagers Wi-Fi connectés & journaux légaux
const PaymentManagement = lazy(() => import('./dashboard/PaymentManagement')); // Transactions Mobile Money
const InvoiceManagement = lazy(() => import('./dashboard/InvoiceManagement')); // Facturation B2B & Reversements
const Analytics = lazy(() => import('./dashboard/Analytics')); // Consommation Data 4G/5G & Statistiques par ligne/campus
const FinanceDashboard = lazy(() => import('./dashboard/FinanceDashboard')); // Revenus & Commissions (Revenue Share)
const Profile = lazy(() => import('./dashboard/Profile')); // Paramètres du compte & Sécurité

// Indicateur de chargement léger
const PageLoader = () => (
  <div className="min-h-screen flex items-center justify-center bg-stone-50 dark:bg-stone-950">
    <div className="flex flex-col items-center gap-3">
      <div className="w-8 h-8 border-4 border-amber-800 border-t-transparent rounded-full animate-spin" />
      <span className="text-xs font-medium text-stone-600 dark:text-stone-400">
        Chargement WIMO...
      </span>
    </div>
  </div>
);

const App = () => {
  const location = useLocation();
  // Pas d'écran d'accueil bloquant lors d'un scan QR Code (/connect)
  const isCaptivePortal = location.pathname.startsWith('/connect');
  const isDashboard = location.pathname.startsWith('/dashboard');
  const [splashDone, setSplashDone] = useState(isCaptivePortal);

  // Afficher le Footer (Desktop) et la MobileBottomNav uniquement sur les pages publiques
  const showPublicChrome = !isCaptivePortal && !isDashboard;

  return (
    <ThemeProvider>
       <ScrollToTop />
      {!splashDone && !isCaptivePortal ? (
        <ProfessionalSplashScreen onComplete={() => setSplashDone(true)} />
      ) : (
        <div className={`min-h-screen flex flex-col ${showPublicChrome ? 'pb-24 md:pb-0' : ''}`}>
          <ToastContainer
            position="top-right"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop
            closeOnClick
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme="colored"
          />

          <main key={location.pathname} className="flex-1 animate-fadeIn">
            <Suspense fallback={<PageLoader />}>
              <Routes>
                {/* --- PARCOURS USAGER (SCAN QR CODE) --- */}
                <Route path="/connect" element={<CaptivePortal />} />
                <Route path="/paiement" element={<PaymentPage />} />

                {/* --- VITRINE & ENRÔLEMENT PARTENAIRES B2B --- */}
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<ServicesPage />} />
                <Route path="/about" element={<AboutPage />} />
                <Route path="/contact" element={<ContactPage />} />
                <Route path="/partenaires" element={<ClientRegistrationPage />} />

                {/* --- CONNEXION & INSCRIPTION --- */}
                <Route path="/login" element={<SecureLogin />} />
                <Route path="/register" element={<SecureRegister />} />

                {/* --- TABLEAU DE BORD GESTIONNAIRE & PARTENAIRES --- */}
                <Route
                  path="/dashboard"
                  element={
                    <PrivateRoute>
                      <AdminLayout />
                    </PrivateRoute>
                  }
                >
                  <Route index element={<AdminHome />} />
                  <Route path="clients" element={<Clients />} />
                  <Route path="subscribers" element={<Subscribers />} />
                  <Route path="payments" element={<PaymentManagement />} />
                  <Route path="invoices" element={<InvoiceManagement />} />
                  <Route path="analytics" element={<Analytics />} />
                  <Route path="finance" element={<FinanceDashboard />} />
                  <Route path="profile" element={<Profile />} />
                  <Route path="vouchers" element={<VoucherGenerator />} />
                </Route>

                {/* --- REDIRECTION SI ROUTE INCONNUE --- */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </main>

          {/* Footer visible uniquement sur Desktop (hidden md:block dans Footer.jsx) */}
          {showPublicChrome && <Footer />}

          {/* Barre inférieure visible uniquement sur Mobile (md:hidden dans MobileBottomNav.jsx) */}
          {showPublicChrome && <MobileBottomNav />}
        </div>
      )}
    </ThemeProvider>
    
  );
};

export default App;
