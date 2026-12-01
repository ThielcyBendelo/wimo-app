import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { QRCodeSVG } from 'qrcode.react';
import { Wifi, ShieldCheck, Smartphone, X, QrCode, CreditCard, CheckCircle2, Loader2, GraduationCap, Bus } from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1/portal';

export default function CaptivePortal() {
  // Récupération des paramètres URL injectés par le QR Code et le routeur (CoovaChilli/MikroTik)
  const params = new URLSearchParams(window.location.search);
  const nasId = params.get('nas') || 'TAXI_KIN_042';
  const clientMac = params.get('mac') || 'AA:BB:CC:11:22:33';
  const uamIp = params.get('uamip') || '192.168.1.1';
  const uamPort = params.get('uamport') || '3990';

  const [step, setStep] = useState('AUTH'); // AUTH -> OTP -> PLANS -> CONNECTED
  const [context, setContext] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState('+243');
  const [matricule, setMatricule] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [user, setUser] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [provider, setProvider] = useState('MPESA');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [radiusCreds, setRadiusCreds] = useState(null);

  // 2. Ajoutez cet état dans CaptivePortal() :
const [showQrModal, setShowQrModal] = useState(false);
const PORTAL_URL = import.meta.env.VITE_PORTAL_URL || window.location.origin;

  const routerFormRef = useRef(null);

  useEffect(() => {
    axios.get(`${API_URL}/context?nas=${nasId}`)
      .then(res => {
        setContext(res.data);
        if (res.data.plans?.length > 0) setSelectedPlan(res.data.plans[0]);
      })
      .catch(() => setError('Impossible de joindre le serveur Wi-Fi.'));
  }, [nasId]);

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.post(`${API_URL}/otp/send`, { phoneNumber, matricule });
      if (res.data.devOtp) setOtpCode(res.data.devOtp); // Auto-remplissage en mode dev
      setStep('OTP');
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur d’envoi du code');
    } finally {
      setLoading(false);
    }
  };

  const handleVerifyOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.post(`${API_URL}/otp/verify`, { phoneNumber, otpCode });
      localStorage.setItem('wimo_token', res.data.token);
      setUser(res.data.user);
      setStep('PLANS');
    } catch (err) {
      setError(err.response?.data?.error || 'Code OTP incorrect');
    } finally {
      setLoading(false);
    }
  };

  const handleActivateWifi = async () => {
    setLoading(true);
    setError('');
    try {
      const res = await axios.post(`${API_URL}/activate-session`, {
        userId: user.id,
        hotspotNas: nasId,
        planId: selectedPlan.id,
        provider,
        clientMac
      });
      setRadiusCreds(res.data.radiusCredentials);
      setStep('CONNECTED');
      
      // Déclenche la connexion réelle sur le routeur local (CoovaChilli) si présent
      setTimeout(() => {
        if (routerFormRef.current && window.location.hostname !== 'localhost') {
          routerFormRef.current.submit();
        }
      }, 1500);
    } catch (err) {
      setError('Échec du paiement ou de l’activation.');
    } finally {
      setLoading(false);
    }
  };

  const isEducation = context?.hotspot?.organization?.type === 'EDUCATION';

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-stone-200 overflow-hidden">
        
        {/* En-tête dynamique selon le lieu (Taxi/Bus ou Université/Institution) */}
        <div className="bg-stone-900 text-white p-6 text-center relative">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-700/30 border border-amber-500/40 mb-3">
            <Wifi className="w-6 h-6 text-amber-400" />
          </div>
          <h1 className="text-xl font-bold tracking-tight">
            {context?.hotspot?.organization?.name || 'WIMO Wi-Fi RDC'}
          </h1>
          <p className="text-xs text-stone-300 mt-1 flex items-center justify-center gap-1.5">
            {isEducation ? <GraduationCap className="w-4 h-4 text-amber-400" /> : <Bus className="w-4 h-4 text-amber-400" />}
            {context?.hotspot?.locationName || 'Point d’accès sécurisé'}
          </p>
        </div>

        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
              {error}
            </div>
          )}

          {/* ÉTAPE 1 : IDENTIFICATION */}
          {step === 'AUTH' && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                  Numéro de téléphone (RDC)
                </label>
                <div className="relative">
                  <Smartphone className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
                  <input
                    type="tel"
                    required
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value)}
                    placeholder="+243 81 000 0000"
                    className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-sm focus:outline-none focus:border-amber-700"
                  />
                </div>
              </div>

              {isEducation && (
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                    Matricule Étudiant / Agent
                  </label>
                  <input
                    type="text"
                    required
                    value={matricule}
                    onChange={(e) => setMatricule(e.target.value)}
                    placeholder="Ex: UNIKIN-2026-8492"
                    className="w-full px-4 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-sm focus:outline-none focus:border-amber-700"
                  />
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-stone-900 hover:bg-stone-800 text-white font-semibold rounded-xl text-sm transition flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Continuer vers le Wi-Fi'}
              </button>
            </form>
          )}

          {/* ÉTAPE 2 : VALIDATION OTP */}
          {step === 'OTP' && (
            <form onSubmit={handleVerifyOtp} className="space-y-4">
              <p className="text-xs text-stone-600 text-center">
                Saisissez le code à 4 chiffres envoyé au <span className="font-bold text-stone-900">{phoneNumber}</span>
              </p>
              <input
                type="text"
                maxLength={4}
                required
                value={otpCode}
                onChange={(e) => setOtpCode(e.target.value)}
                placeholder="0000"
                className="w-full text-center tracking-[1em] text-2xl font-bold py-3 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:border-amber-700"
              />
              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-amber-800 hover:bg-amber-900 text-white font-semibold rounded-xl text-sm transition flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Vérifier le code'}
              </button>
            </form>
          )}

                   {/* ÉTAPE 3 : CHOIX DU FORFAIT & MOBILE MONEY */}
          {step === 'PLANS' && (
            <div className="space-y-5">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-2">
                  1. Choisissez votre forfait
                </label>
                <div className="space-y-2.5">
                  {context?.plans?.map((plan) => {
                    const isSelected = selectedPlan?.id === plan.id;
                    return (
                      <div
                        key={plan.id}
                        onClick={() => setSelectedPlan(plan)}
                        className={`p-3.5 rounded-xl border cursor-pointer transition flex items-center justify-between ${
                          isSelected
                            ? 'border-amber-700 bg-amber-50/60 ring-1 ring-amber-700'
                            : 'border-stone-200 hover:border-stone-300 bg-stone-50/50'
                        }`}
                      >
                        <div>
                          <p className="font-bold text-sm text-stone-900">{plan.name}</p>
                          <p className="text-xs text-stone-500">
                            Débit max : {(plan.bandwidthDownKbps / 1024).toFixed(0)} Mbps
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="font-extrabold text-sm text-amber-800">
                            {plan.priceCdf === 0 ? 'GRATUIT' : `${plan.priceCdf.toLocaleString()} FC`}
                          </span>
                          {plan.priceUsd > 0 && (
                            <p className="text-[11px] text-stone-400">~${plan.priceUsd}</p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Sélection Mobile Money uniquement si le forfait est payant */}
              {selectedPlan?.priceCdf > 0 && (
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-2">
                    2. Paiement Mobile Money
                  </label>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'MPESA', label: 'M-Pesa', color: 'border-red-600 text-red-700 bg-red-50' },
                      { id: 'AIRTEL', label: 'Airtel Money', color: 'border-red-500 text-red-600 bg-red-50' },
                      { id: 'ORANGE', label: 'Orange Money', color: 'border-orange-500 text-orange-700 bg-orange-50' }
                    ].map((op) => (
                      <button
                        key={op.id}
                        type="button"
                        onClick={() => setProvider(op.id)}
                        className={`py-2.5 px-2 rounded-xl border text-xs font-bold transition ${
                          provider === op.id
                            ? op.color + ' ring-1 ring-current'
                            : 'border-stone-200 text-stone-600 bg-white hover:bg-stone-50'
                        }`}
                      >
                        {op.label}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleActivateWifi}
                disabled={loading || !selectedPlan}
                className="w-full py-3.5 bg-stone-900 hover:bg-stone-800 text-white font-bold rounded-xl text-sm transition flex items-center justify-center gap-2 shadow-md"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <CreditCard className="w-4 h-4 text-amber-400" />
                    {selectedPlan?.priceCdf === 0
                      ? 'Activer mon accès gratuit'
                      : `Payer ${selectedPlan?.priceCdf?.toLocaleString()} FC & Connecter`}
                  </>
                )}
              </button>
            </div>
          )}

          {/* ÉTAPE 4 : CONNECTÉ + FORMULAIRE CACHÉ POUR ROUTEUR COOVACHILLI */}
          {step === 'CONNECTED' && (
            <div className="text-center space-y-4 py-4">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="w-9 h-9" />
              </div>
              <div>
                <h2 className="text-lg font-extrabold text-stone-900">Connexion Wi-Fi Active !</h2>
                <p className="text-xs text-stone-500 mt-1">
                  Votre appareil est désormais autorisé sur le réseau <span className="font-semibold">{nasId}</span>.
                </p>
              </div>

              {radiusCreds && (
                <div className="p-3 bg-stone-100 rounded-xl text-left text-xs font-mono text-stone-600 space-y-1 border border-stone-200">
                  <p>Session : <span className="font-bold text-stone-900">{radiusCreds.username}</span></p>
                  <p>MAC : <span className="font-bold text-stone-900">{clientMac}</span></p>
                </div>
              )}

              {/* Formulaire invisible soumis automatiquement vers le routeur local */}
              <form
                ref={routerFormRef}
                method="POST"
                action={`http://${uamIp}:${uamPort}/logon`}
                className="hidden"
              >
                <input type="hidden" name="username" value={radiusCreds?.username || ''} />
                <input type="hidden" name="password" value={radiusCreds?.password || ''} />
              </form>
            </div>
          )}

                          {/* Pied de page sécurité + Bouton permanent QR Code */}
          <div className="mt-6 pt-4 border-t border-stone-100 flex flex-col items-center gap-3 relative z-20">
            <button
              type="button"
              onClick={() => setShowQrModal(true)}
              className="w-full py-2.5 px-4 rounded-xl bg-stone-100 hover:bg-stone-200 !text-stone-900 font-semibold text-xs flex items-center justify-center gap-2 border border-stone-300 cursor-pointer transition"
            >
              <QrCode className="w-4 h-4 text-amber-700" />
              <span>Afficher le QR Code de ce Wi-Fi</span>
            </button>

            <div className="flex items-center justify-center gap-1.5 text-[11px] text-stone-400">
              <ShieldCheck className="w-4 h-4 text-amber-700" />
              <span>Navigation chiffrée & isolation client • WIMO RDC</span>
            </div>
          </div>

         </div>
      </div>

      {/* COLLEZ LA MODALE ICI (juste avant le dernier </div>) */}
      {showQrModal && (
        <div
          onClick={() => setShowQrModal(false)}
          style={{ position: 'fixed', inset: 0, backgroundColor: 'rgba(12, 10, 9, 0.8)', zIndex: 9999 }}
          className="flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white w-full max-w-xs rounded-2xl p-6 text-center shadow-2xl border border-stone-200 relative"
          >
            <button
              type="button"
              onClick={() => setShowQrModal(false)}
              className="absolute top-3 right-3 p-1.5 rounded-lg text-stone-500 hover:text-stone-900 hover:bg-stone-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-base font-extrabold !text-stone-900">Scanner pour se connecter</h3>
            <p className="text-xs !text-stone-500 mt-1 mb-4">
              {context?.hotspot?.locationName || nasId}
            </p>

            <div className="bg-stone-50 p-4 rounded-xl border-2 border-dashed border-stone-300 inline-block">
              <QRCodeSVG
                value={`${window.location.origin}/connect?nas=${nasId}`}
                size={180}
                fgColor="#1c1917"
                bgColor="#fafaf9"
                level="H"
              />
            </div>

            <p className="mt-4 text-[11px] font-mono !text-stone-600">
              Borne : {nasId}
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

