import React, { useState } from 'react';
import { CreditCard, Smartphone, CheckCircle2 } from 'lucide-react';
import Navbar from '../components/Navbar';

export default function PaymentPage() {
  const [phone, setPhone] = useState('+243');
  const [operator, setOperator] = useState('MPESA');
  const [amount, setAmount] = useState('1000');
  const [paid, setPaid] = useState(false);

  const handlePay = (e) => {
    e.preventDefault();
    setPaid(true);
  };

  return (
    <div className="min-h-screen bg-[#faf9f6] text-stone-900">
      <Navbar />
      <div className="max-w-md mx-auto px-4 py-12">
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200 shadow-sm">
          <h1 className="text-xl font-bold text-stone-950 mb-1">Recharger un Pass Wi-Fi</h1>
          <p className="text-xs text-stone-500 mb-6">Valable dans tous les taxis, bus et campus équipés WIMO.</p>

          {paid ? (
            <div className="text-center py-6 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h2 className="font-bold text-lg">Paiement confirmé !</h2>
              <p className="text-xs text-stone-600">Votre crédit Wi-Fi de {amount} FC est lié au numéro {phone}.</p>
            </div>
          ) : (
            <form onSubmit={handlePay} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">Forfait (CDF)</label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { val: '500', label: '500 FC (45m)' },
                    { val: '1000', label: '1000 FC (3h)' },
                    { val: '2500', label: '2500 FC (24h)' },
                  ].map((p) => (
                    <button
                      type="button"
                      key={p.val}
                      onClick={() => setAmount(p.val)}
                      className={`py-2.5 px-2 rounded-xl border text-xs font-bold ${
                        amount === p.val ? 'bg-amber-800 text-white border-amber-800' : 'bg-stone-50 text-stone-700 border-stone-200'
                      }`}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-stone-600 mb-1.5">Opérateur Mobile Money</label>
                <div className="grid grid-cols-2 gap-2">
                  {['MPESA', 'AIRTEL', 'ORANGE', 'AFRIMONEY'].map((op) => (
                    <button
                      type="button"
                      key={op}
                      onClick={() => setOperator(op)}
                      className={`py-2 rounded-xl border text-xs font-bold ${
                        operator === op ? 'bg-stone-950 text-white border-stone-950' : 'bg-white text-stone-700 border-stone-200'
                      }`}
                    >
                      {op}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-stone-600 mb-1">Numéro Mobile Money</label>
                <div className="relative">
                  <Smartphone className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-xl bg-stone-950 hover:bg-stone-800 text-white font-semibold text-sm flex items-center justify-center gap-2"
              >
                <CreditCard className="w-4 h-4 text-amber-400" /> Payer {amount} FC
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
