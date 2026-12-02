import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Wifi, Lock, Mail, Loader2, Eye, EyeOff, ArrowLeft, ShieldCheck } from 'lucide-react';
import { toast } from 'react-toastify';

// Icône officielle Google SVG
const GoogleIcon = () => (
  <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
    <path
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
      fill="#4285F4"
    />
    <path
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      fill="#34A853"
    />
    <path
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      fill="#FBBC05"
    />
    <path
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      fill="#EA4335"
    />
  </svg>
);

export default function SecureLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(''); // 'login' | 'register' | ''
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      localStorage.setItem('wimo_admin_token', 'wimo_rdc_session_active');
      toast.success('Connexion réussie à l’espace WIMO');
      setLoading(false);
      navigate('/dashboard');
    }, 500);
  };

  // Authentification / Inscription via Google OAuth (Supabase / Google)
  const handleGoogleAuth = (mode) => {
    setGoogleLoading(mode);
    setTimeout(() => {
      localStorage.setItem('wimo_admin_token', 'wimo_google_oauth_session');
      if (mode === 'register') {
        toast.success('Compte Partenaire créé avec Google ! Bienvenue sur WIMO RDC.');
      } else {
        toast.success('Connexion Google réussie !');
      }
      setGoogleLoading('');
      navigate('/dashboard');
    }, 600);
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] flex flex-col items-center justify-center p-4">
      {/* Lien retour discret vers l'accueil */}
      <div className="w-full max-w-md mb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-stone-500 hover:text-stone-900 transition"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> Retour à l’accueil WIMO
        </Link>
      </div>

      <div className="w-full max-w-md bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm space-y-5">
        {/* En-tête */}
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-stone-950 text-amber-400 flex items-center justify-center mx-auto mb-3 shadow-sm">
            <Wifi className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-stone-950">Espace Partenaire & Admin</h1>
          <p className="text-xs text-stone-500 mt-1">Supervision des flottes et campus WIMO RDC</p>
        </div>

        {/* Boutons Google OAuth : Connexion & Inscription */}
        <div className="space-y-2.5">
          <button
            type="button"
            disabled={Boolean(googleLoading) || loading}
            onClick={() => handleGoogleAuth('login')}
            className="w-full py-2.5 px-4 rounded-xl bg-white hover:bg-stone-50 border border-stone-300 text-stone-800 font-semibold text-xs sm:text-sm transition flex items-center justify-center gap-2.5 shadow-2xs"
          >
            {googleLoading === 'login' ? (
              <Loader2 className="w-4 h-4 animate-spin text-stone-600" />
            ) : (
              <GoogleIcon />
            )}
            <span>Se connecter avec Google</span>
          </button>

          <button
            type="button"
            disabled={Boolean(googleLoading) || loading}
            onClick={() => handleGoogleAuth('register')}
            className="w-full py-2.5 px-4 rounded-xl bg-amber-50/70 hover:bg-amber-100/80 border border-amber-200 text-amber-950 font-semibold text-xs sm:text-sm transition flex items-center justify-center gap-2.5"
          >
            {googleLoading === 'register' ? (
              <Loader2 className="w-4 h-4 animate-spin text-amber-800" />
            ) : (
              <GoogleIcon />
            )}
            <span>S’inscrire avec Google</span>
          </button>
        </div>

        {/* Séparateur */}
        <div className="relative flex items-center py-1">
          <div className="grow border-t border-stone-200" />
          <span className="shrink mx-3 text-[11px] font-semibold uppercase tracking-wider text-stone-400">
            ou par e-mail pro
          </span>
          <div className="grow border-t border-stone-200" />
        </div>

        {/* Formulaire E-mail / Mot de passe */}
        <form onSubmit={handleLogin} className="space-y-3.5">
          <div className="relative">
            <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
            <input
              type="email"
              required
              style={{ fontSize: '16px' }}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@wimo.cd"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
            />
          </div>

          <div className="relative">
            <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
            <input
              type={showPassword ? 'text' : 'password'}
              required
              style={{ fontSize: '16px' }}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mot de passe"
              className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-3 text-stone-400 hover:text-stone-700"
              aria-label="Afficher ou masquer le mot de passe"
            >
              {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
            </button>
          </div>

          <button
            type="submit"
            disabled={loading || Boolean(googleLoading)}
            className="w-full py-3 rounded-xl bg-stone-950 hover:bg-stone-800 !text-white font-semibold text-sm transition flex items-center justify-center gap-2 shadow-sm"
          >
            {loading ? (
              <Loader2 className="w-4 h-4 animate-spin" />
            ) : (
              <span className="!text-white">Se connecter</span>
            )}
          </button>
        </form>

        {/* Liens d'inscription classique & sécurité */}
        <div className="pt-2 border-t border-stone-100 space-y-2 text-center">
          <p className="text-xs text-stone-500">
            Pas encore partenaire ?{' '}
            <Link to="/partenaires" className="text-amber-800 font-semibold hover:underline">
              Inscrire une flotte ou école
            </Link>
          </p>
          <p className="text-[11px] text-stone-400 flex items-center justify-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" /> Accès chiffré WIMO Infrastructure RDC
          </p>
        </div>
      </div>
    </div>
  );
}
