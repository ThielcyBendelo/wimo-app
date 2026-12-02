import React, { useState, useEffect, useRef } from 'react';
import axios from 'axios';
import { QRCodeSVG } from 'qrcode.react';
import {
  Wifi,
  ShieldCheck,
  Smartphone,
  X,
  QrCode,
  CreditCard,
  CheckCircle2,
  Loader2,
  GraduationCap,
  Bus,
  Building2,
  UserCheck,
  Ticket,
  Clock,
  BookOpen,
  Zap,
} from 'lucide-react';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api/v1/portal';

export default function CaptivePortal() {
  // Récupération des paramètres URL injectés par le QR Code et le routeur (CoovaChilli/MikroTik)
  const params = new URLSearchParams(window.location.search);
  const nasId = params.get('nas') || 'TAXI_KIN_042';
  const clientMac = params.get('mac') || 'AA:BB:CC:11:22:33';
  const uamIp = params.get('uamip') || '192.168.1.1';
  const uamPort = params.get('uamport') || '3990';

  const [step, setStep] = useState('AUTH'); // AUTH -> OTP -> PLANS -> VOUCHER -> CONNECTED
  const [context, setContext] = useState(null);
  const [phoneNumber, setPhoneNumber] = useState(localStorage.getItem('wimo_phone') || '+243');
  const [matricule, setMatricule] = useState('');
  const [otpCode, setOtpCode] = useState('');
  const [voucherCode, setVoucherCode] = useState('');
  const [user, setUser] = useState(null);
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [provider, setProvider] = useState('MPESA');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [radiusCreds, setRadiusCreds] = useState(null);
  const [remainingSeconds, setRemainingSeconds] = useState(0);

  // États pour le mode Institution & Entreprise (Registre Visiteur)
  const [visitorName, setVisitorName] = useState('');
  const [visitorCompany, setVisitorCompany] = useState('');
  const [hostName, setHostName] = useState('');

  const [showQrModal, setShowQrModal] = useState(false);
  const PORTAL_URL = import.meta.env.VITE_PORTAL_URL || window.location.origin;

  const routerFormRef = useRef(null);

  // 1. Chargement du contexte du Hotspot + vérification silencieuse du Pass Roaming
  useEffect(() => {
    axios
      .get(`${API_URL}/context?nas=${nasId}`)
      .then((res) => {
        setContext(res.data);
        if (res.data.plans?.length > 0) setSelectedPlan(res.data.plans[0]);

        const orgType = res.data?.hotspot?.organization?.type;
        const isEdu = orgType === 'EDUCATION' || nasId.startsWith('UNIV_') || nasId.startsWith('ECOLE_');
        const isInst = orgType === 'INSTITUTION' || nasId.startsWith('INST_') || nasId.startsWith('CORP_');

        // Uniquement pour les Transports : passage direct aux forfaits (Mode Express sans OTP)
        if (!isEdu && !isInst) {
          setStep('PLANS');
        }
      })
      .catch(() => setError('Impossible de joindre le serveur Wi-Fi.'));

    // Vérification automatique du Pass Roaming multi-véhicules
    const roamingToken = localStorage.getItem('wimo_roaming_token');
    if (roamingToken) {
      axios
        .post(`${API_URL}/roaming/check`, { roamingToken, nasIdentifier: nasId, clientMac })
        .then((res) => {
          if (res.data.active) {
            setRadiusCreds(res.data.radiusCredentials);
            setRemainingSeconds(res.data.remainingSeconds || 1800);
            setStep('CONNECTED');
            setTimeout(() => {
              if (routerFormRef.current && window.location.hostname !== 'localhost') {
                routerFormRef.current.submit();
              }
            }, 1500);
          }
        })
        .catch(() => {});
    }
  }, [nasId, clientMac]);

  // 2. Compte à rebours en temps réel une fois connecté
  useEffect(() => {
    if (step !== 'CONNECTED' || remainingSeconds <= 0) return;
    const timer = setInterval(() => {
      setRemainingSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [step, remainingSeconds]);

  const formatTime = (secs) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return `${h > 0 ? h + 'h ' : ''}${m}m ${s}s`;
  };

  // Enregistrement Visiteur Temporaire (Mode Institution / Entreprise)
  const handleRegisterVisitor = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    localStorage.setItem('wimo_phone', phoneNumber);

    try {
      const res = await axios.post(`${API_URL}/visitor/register`, {
        fullName: visitorName,
        company: visitorCompany,
        hostName,
        phoneNumber,
        hotspotNas: nasId,
        clientMac,
      });

      setRadiusCreds(res.data.radiusCredentials);
      setRemainingSeconds(res.data.expiresInSeconds || 14400);
      setStep('CONNECTED');

      setTimeout(() => {
        if (routerFormRef.current && window.location.hostname !== 'localhost') {
          routerFormRef.current.submit();
        }
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Erreur lors de l’enregistrement visiteur.');
    } finally {
      setLoading(false);
    }
  };

  const handleSendOtp = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    localStorage.setItem('wimo_phone', phoneNumber);
    try {
      const res = await axios.post(`${API_URL}/otp/send`, { phoneNumber, matricule });
      if (res.data.devOtp) setOtpCode(res.data.devOtp);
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
      if (res.data.user?.roamingToken) {
        localStorage.setItem('wimo_roaming_token', res.data.user.roamingToken);
      }
      setUser(res.data.user);
      setStep('PLANS');
    } catch (err) {
      setError(err.response?.data?.error || 'Code OTP incorrect');
    } finally {
      setLoading(false);
    }
  };

  // 3. Activation Wi-Fi (Fonctionne avec ou sans étape OTP préalable en mode Express)
  const handleActivateWifi = async () => {
    if (!phoneNumber || phoneNumber.length < 10) {
      setError('Veuillez saisir un numéro Mobile Money valide (+243...).');
      return;
    }
    setLoading(true);
    setError('');
    localStorage.setItem('wimo_phone', phoneNumber);

    try {
      const res = await axios.post(`${API_URL}/activate-session`, {
        userId: user?.id || null,
        phoneNumber,
        hotspotNas: nasId,
        planId: selectedPlan.id,
        provider,
        clientMac,
      });

      setRadiusCreds(res.data.radiusCredentials);
      if (res.data.roamingToken) {
        localStorage.setItem('wimo_roaming_token', res.data.roamingToken);
      }
      setRemainingSeconds(selectedPlan.durationSeconds || 2700);
      setStep('CONNECTED');

      setTimeout(() => {
        if (routerFormRef.current && window.location.hostname !== 'localhost') {
          routerFormRef.current.submit();
        }
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Échec du paiement ou de l’activation.');
    } finally {
      setLoading(false);
    }
  };

  // 4. Activation par Code Ticket Prépayé (Voucher)
  const handleRedeemVoucher = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      const res = await axios.post(`${API_URL}/voucher/redeem`, {
        code: voucherCode,
        phoneNumber,
        hotspotNas: nasId,
        clientMac,
      });

      setRadiusCreds(res.data.radiusCredentials);
      setRemainingSeconds(res.data.plan?.durationSeconds || 2700);
      setStep('CONNECTED');

      setTimeout(() => {
        if (routerFormRef.current && window.location.hostname !== 'localhost') {
          routerFormRef.current.submit();
        }
      }, 1500);
    } catch (err) {
      setError(err.response?.data?.error || 'Code ticket invalide ou déjà utilisé.');
    } finally {
      setLoading(false);
    }
  };

  const isEducation =
    context?.hotspot?.organization?.type === 'EDUCATION' ||
    nasId.startsWith('UNIV_') ||
    nasId.startsWith('ECOLE_');

  const isInstitution =
    context?.hotspot?.organization?.type === 'INSTITUTION' ||
    nasId.startsWith('INST_') ||
    nasId.startsWith('CORP_');


  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 flex flex-col items-center justify-center p-4 font-sans">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl border border-stone-200 overflow-hidden">
        {/* En-tête dynamique selon le lieu (Taxi/Bus ou Université/Institution) */}
        <div className="bg-stone-900 !text-white p-6 text-center relative">
          <button
            type="button"
            onClick={() => setShowQrModal(true)}
            title="Afficher le QR Code de ce Wi-Fi"
            className="absolute right-4 top-4 p-2 rounded-lg bg-stone-800 hover:bg-stone-700 text-amber-400 transition"
          >
            <QrCode className="w-5 h-5" />
          </button>

          <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-amber-700/30 border border-amber-500/40 mb-3">
            <Wifi className="w-6 h-6 text-amber-400" />
          </div>
          <h1 className="text-xl font-bold tracking-tight !text-white">
            {context?.hotspot?.organization?.name || 'WIMO Wi-Fi RDC'}
          </h1>
          <p className="text-xs text-stone-300 mt-1 flex items-center justify-center gap-1.5">
            {isEducation ? (
              <GraduationCap className="w-4 h-4 text-amber-400" />
            ) : (
              <Bus className="w-4 h-4 text-amber-400" />
            )}
            {context?.hotspot?.locationName || `Point d’accès : ${nasId}`}
          </p>
        </div>

        <div className="p-6">
          {error && (
            <div className="mb-4 p-3 rounded-lg bg-red-50 border border-red-200 text-red-700 text-xs font-medium">
              {error}
            </div>
          )}

          {/* ÉTAPE 1 : IDENTIFICATION (Surtout pour Écoles / Universités ou comptes vérifiés) */}
          {step === 'AUTH' && (
            <form onSubmit={handleSendOtp} className="space-y-4">
              {isEducation && (
                <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <BookOpen className="w-5 h-5 text-amber-700 shrink-0" />
                    <div>
                      <p className="text-xs font-bold text-stone-900">Portail Étudiant & Intranet</p>
                      <p className="text-[11px] text-stone-600">Accès gratuit aux ressources académiques</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setRemainingSeconds(7200);
                      setStep('CONNECTED');
                    }}
                    className="px-3 py-1.5 bg-amber-700 !text-white text-xs font-semibold rounded-lg"
                  >
                    Accéder
                  </button>
                </div>
              )}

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
                className="w-full py-3 bg-stone-900 hover:bg-stone-800 !text-white font-semibold rounded-xl text-sm transition flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Continuer vers le Wi-Fi'}
              </button>

              <div className="flex items-center justify-between pt-2 border-t border-stone-100 text-xs">
                <button
                  type="button"
                  onClick={() => setStep('PLANS')}
                  className="text-amber-800 font-semibold hover:underline"
                >
                  Achat rapide sans SMS →
                </button>
                <button
                  type="button"
                  onClick={() => setStep('VOUCHER')}
                  className="text-stone-600 hover:text-stone-900 flex items-center gap-1 font-medium"
                >
                  <Ticket className="w-3.5 h-3.5" /> J'ai un code ticket
                </button>
              </div>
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
                className="w-full py-3 bg-amber-800 hover:bg-amber-900 !text-white font-semibold rounded-xl text-sm transition flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Vérifier le code'}
              </button>
              <button
                type="button"
                onClick={() => setStep('AUTH')}
                className="w-full text-center text-xs text-stone-500 hover:text-stone-800"
              >
                ← Modifier le numéro
              </button>
            </form>
          )}

          {/* ÉTAPE 3 : CHOIX DU FORFAIT & PAIEMENT EXPRESS MOBILE MONEY */}
          {step === 'PLANS' && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-stone-500">
                  Forfaits disponibles
                </span>
                <button
                  type="button"
                  onClick={() => setStep('VOUCHER')}
                  className="text-xs text-amber-800 font-semibold flex items-center gap-1 hover:underline"
                >
                  <Ticket className="w-3.5 h-3.5" /> Code Ticket
                </button>
              </div>

              <div className="space-y-2.5">
                {(context?.plans || []).map((plan) => {
                  const isSelected = selectedPlan?.id === plan.id;
                  return (
                    <div
                      key={plan.id}
                      onClick={() => setSelectedPlan(plan)}
                      className={`p-3.5 rounded-xl border-2 cursor-pointer transition flex items-center justify-between ${
                        isSelected
                          ? 'border-amber-700 bg-amber-50/60'
                          : 'border-stone-200 hover:border-stone-300 bg-white'
                      }`}
                    >
                      <div>
                        <p className="font-bold text-sm text-stone-900">{plan.name}</p>
                        <p className="text-xs text-stone-500">
                          {Math.round(plan.durationSeconds / 60)} min •{' '}
                          {plan.dataLimitMb ? `${plan.dataLimitMb} Mo` : 'Données illimitées'}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="font-extrabold text-sm text-amber-800">
                          {plan.priceCdf === 0 ? 'GRATUIT' : `${plan.priceCdf} FC`}
                        </p>
                        {plan.priceUsd > 0 && (
                          <p className="text-[11px] text-stone-400">ou ${plan.priceUsd}</p>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {selectedPlan && selectedPlan.priceCdf > 0 && (
                <div className="space-y-3 pt-2 border-t border-stone-100">
                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1.5">
                      Paiement Mobile Money (RDC)
                    </label>
                    <div className="grid grid-cols-3 gap-2">
                      {['MPESA', 'AIRTEL', 'ORANGE'].map((op) => (
                        <button
                          key={op}
                          type="button"
                          onClick={() => setProvider(op)}
                          className={`py-2 rounded-lg text-xs font-bold border transition ${
                            provider === op
                              ? 'bg-stone-900 !text-white border-stone-900'
                              : 'bg-stone-50 text-stone-700 border-stone-200'
                          }`}
                        >
                          {op}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-stone-600 mb-1">
                      Numéro de paiement
                    </label>
                    <input
                      type="tel"
                      required
                      value={phoneNumber}
                      onChange={(e) => setPhoneNumber(e.target.value)}
                      placeholder="+243 81 000 0000"
                      className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-300 rounded-xl text-sm focus:outline-none focus:border-amber-700"
                    />
                  </div>
                </div>
              )}

              <button
                type="button"
                onClick={handleActivateWifi}
                disabled={loading || !selectedPlan}
                className="w-full py-3.5 bg-amber-700 hover:bg-amber-800 !text-white font-bold rounded-xl text-sm transition flex items-center justify-center gap-2 shadow-md"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <>
                    <Zap className="w-4 h-4" />
                    {selectedPlan?.priceCdf === 0
                      ? 'Activer l’accès gratuit'
                      : `Payer ${selectedPlan?.priceCdf || ''} FC & Connecter`}
                  </>
                )}
              </button>
            </div>
          )}

          {/* ÉTAPE ALTERNATIVE : CODE TICKET PRÉPAYÉ (VOUCHER) */}
          {step === 'VOUCHER' && (
            <form onSubmit={handleRedeemVoucher} className="space-y-4">
              <div className="text-center">
                <div className="inline-flex p-2.5 rounded-full bg-amber-100 text-amber-800 mb-2">
                  <Ticket className="w-5 h-5" />
                </div>
                <h3 className="font-bold text-sm text-stone-900">Activer un ticket prépayé</h3>
                <p className="text-xs text-stone-500 mt-1">
                  Saisissez le code acheté auprès du receveur, du chauffeur ou de la cantine.
                </p>
              </div>

              <input
                type="text"
                required
                value={voucherCode}
                onChange={(e) => setVoucherCode(e.target.value.toUpperCase())}
                placeholder="Ex: WIMO-8492"
                className="w-full text-center tracking-widest font-mono text-lg font-bold py-3 bg-stone-50 border border-stone-300 rounded-xl uppercase focus:outline-none focus:border-amber-700"
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full py-3 bg-stone-900 hover:bg-stone-800 !text-white font-semibold rounded-xl text-sm transition flex items-center justify-center gap-2"
              >
                {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : 'Valider le ticket'}
              </button>

              <button
                type="button"
                onClick={() => setStep('PLANS')}
                className="w-full text-center text-xs text-stone-500 hover:text-stone-800"
              >
                ← Retour aux forfaits Mobile Money
              </button>
            </form>
          )}

          {/* ÉTAPE 4 : CONNECTÉ + COMPTE À REBOURS + ROAMING */}
          {step === 'CONNECTED' && (
            <div className="text-center space-y-4 py-2">
              <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-emerald-100 text-emerald-700">
                <CheckCircle2 className="w-8 h-8" />
              </div>

              <div>
                <span className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-[11px] font-bold">
                  Pass Roaming Multi-Véhicules Actif
                </span>
                <h2 className="text-lg font-bold text-stone-900 mt-2">Connexion Internet Active</h2>
                <p className="text-xs text-stone-500 mt-1">
                  Votre session reste valide si vous montez dans un autre véhicule partenaire WIMO.
                </p>
              </div>

              {remainingSeconds > 0 && (
                <div className="p-3.5 rounded-xl bg-stone-50 border border-stone-200">
                  <p className="text-[11px] uppercase tracking-wider text-stone-500 flex items-center justify-center gap-1">
                    <Clock className="w-3.5 h-3.5" /> Temps restant estimé
                  </p>
                  <p className="text-2xl font-mono font-extrabold text-stone-900 mt-0.5">
                    {formatTime(remainingSeconds)}
                  </p>
                </div>
              )}

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={() => setStep('PLANS')}
                  className="py-2.5 bg-amber-700 hover:bg-amber-800 !text-white font-semibold rounded-xl text-xs transition"
                >
                  + Prolonger le pass
                </button>
                <button
                  type="button"
                  onClick={() => setShowQrModal(true)}
                  className="py-2.5 bg-stone-900 hover:bg-stone-800 !text-white font-semibold rounded-xl text-xs transition flex items-center justify-center gap-1.5"
                >
                  <QrCode className="w-3.5 h-3.5" /> Partager le Wi-Fi
                </button>
              </div>

              {/* Formulaire invisible de soumission automatique vers le routeur local CoovaChilli/MikroTik */}
              {radiusCreds && (
                <form
                  ref={routerFormRef}
                  action={`http://${uamIp}:${uamPort}/logon`}
                  method="GET"
                  className="hidden"
                >
                  <input type="hidden" name="username" value={radiusCreds.username} />
                  <input type="hidden" name="password" value={radiusCreds.password} />
                </form>
              )}
            </div>
          )}
        </div>

        {/* Pied de page sécurité */}
        <div className="bg-stone-50 px-6 py-3 border-t border-stone-200 flex items-center justify-center gap-2 text-[11px] text-stone-500">
          <ShieldCheck className="w-4 h-4 text-emerald-600" />
          <span>Réseau isolé et chiffré • Propulsé par WIMO RDC</span>
        </div>
      </div>

      {/* Modale QR Code pour partage rapide ou impression */}
      {showQrModal && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-2xl p-6 max-w-xs w-full text-center relative shadow-2xl">
            <button
              type="button"
              onClick={() => setShowQrModal(false)}
              className="absolute right-3 top-3 p-1.5 rounded-full hover:bg-stone-100 text-stone-500"
            >
              <X className="w-4 h-4" />
            </button>
            <h3 className="font-bold text-base text-stone-900 mb-1">Scanner pour le Wi-Fi</h3>
            <p className="text-xs text-stone-500 mb-4">{nasId}</p>
            <div className="p-3 bg-stone-50 border border-stone-200 rounded-xl inline-block mb-4">
              <QRCodeSVG value={`${PORTAL_URL}/connect?nas=${nasId}`} size={180} />
            </div>
            <p className="text-[11px] text-stone-500">
              Scannez ce code avec l’appareil photo de votre téléphone pour accéder à Internet.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}

