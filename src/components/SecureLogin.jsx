import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { Wifi, Lock, Mail, Loader2 } from 'lucide-react';
import { toast } from 'react-toastify';

export default function SecureLogin() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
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

  return (
    <div className="min-h-screen bg-[#faf9f6] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-3xl p-8 border border-stone-200 shadow-sm space-y-6">
        <div className="text-center">
          <div className="w-12 h-12 rounded-2xl bg-stone-950 text-amber-400 flex items-center justify-center mx-auto mb-3">
            <Wifi className="w-6 h-6" />
          </div>
          <h1 className="text-xl font-bold text-stone-950">Espace Partenaire & Admin</h1>
          <p className="text-xs text-stone-500 mt-1">Supervision des flottes et campus WIMO RDC</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div className="relative">
            <Mail className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@wimo.cd"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
            />
          </div>
          <div className="relative">
            <Lock className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Mot de passe"
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3 rounded-xl bg-stone-950 hover:bg-stone-800 text-white font-semibold text-sm transition flex items-center justify-center gap-2"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Se connecter'}
          </button>
        </form>

        <p className="text-center text-xs text-stone-500">
          Pas encore partenaire ?{' '}
          <Link to="/partenaires" className="text-amber-800 font-semibold hover:underline">
            Inscrire une flotte ou école
          </Link>
        </p>
      </div>
    </div>
  );
}
