import React, { useState, useEffect } from 'react';
import { Wifi } from 'lucide-react';

const STEPS = [
  'Initialisation du réseau sécurisé...',
  'Vérification des points d’accès...',
  'Prêt pour la connexion',
];

export default function ProfessionalSplashScreen({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => onComplete?.(), 200);
          return 100;
        }
        const next = prev + 10;
        if (next >= 70) setStepIndex(2);
        else if (next >= 35) setStepIndex(1);
        return next;
      });
    }, 90);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <div className="fixed inset-0 z-[9999] bg-stone-950 text-white flex flex-col items-center justify-center px-6">
      <div className="w-full max-w-xs text-center space-y-6">
        {/* Logo WIMO */}
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-2xl bg-amber-800/25 border border-amber-500/40 flex items-center justify-center mb-3 shadow-lg">
            <Wifi className="w-8 h-8 text-amber-400 animate-pulse" />
          </div>
          <h1 className="text-2xl font-bold tracking-tight text-white">WIMO</h1>
          <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-amber-400 mt-1">
            Wi-Fi Sécurisé RDC
          </span>
        </div>

        {/* Barre de progression épurée */}
        <div className="space-y-2">
          <div className="w-full h-1.5 bg-stone-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-amber-700 to-amber-400 transition-all duration-150 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-stone-400">
            <span>{STEPS[stepIndex]}</span>
            <span className="font-mono font-semibold text-amber-400">{progress}%</span>
          </div>
        </div>
      </div>
    </div>
  );
}
