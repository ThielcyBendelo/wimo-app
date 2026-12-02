import React, { useState } from 'react';
import {
  FileText,
  Download,
  Plus,
  Search,
  CheckCircle2,
  Clock,
  Printer,
  X,
  Building2,
} from 'lucide-react';
import { toast } from 'react-toastify';

export default function InvoiceManagement() {
  const [invoices, setInvoices] = useState([
    {
      id: 'FAC-2026-001',
      client: 'Université de Kinshasa (UNIKIN)',
      description: 'Déploiement Campus • 18 bornes haute densité',
      date: '15 Nov 2026',
      amount: '2 400 USD',
      status: 'PAID',
    },
    {
      id: 'FAC-2026-002',
      client: 'Flotte Express Kinshasa',
      description: 'Kit Routeurs 4G/5G embarqués (25 Taxis-Bus)',
      date: '28 Nov 2026',
      amount: '1 850 USD',
      status: 'PAID',
    },
    {
      id: 'FAC-2026-003',
      client: 'Ministère • Hall Visiteurs Gombe',
      description: 'Licence Portail Visiteurs & Maintenance Q4',
      date: '01 Déc 2026',
      amount: '950 USD',
      status: 'PENDING',
    },
  ]);

  const [statusFilter, setStatusFilter] = useState('ALL');
  const [searchQuery, setSearchQuery] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [previewInvoice, setPreviewInvoice] = useState(null);

  const [newInvoice, setNewInvoice] = useState({
    client: '',
    description: '',
    amount: '',
    currency: 'USD',
  });

  const handleCreateInvoice = (e) => {
    e.preventDefault();
    const nextNum = String(invoices.length + 1).padStart(3, '0');
    const created = {
      id: `FAC-2026-${nextNum}`,
      client: newInvoice.client,
      description: newInvoice.description,
      date: "Aujourd'hui",
      amount: `${newInvoice.amount} ${newInvoice.currency}`,
      status: 'PENDING',
    };

    setInvoices([created, ...invoices]);
    setShowCreateModal(false);
    setNewInvoice({ client: '', description: '', amount: '', currency: 'USD' });
    toast.success(`Facture ${created.id} créée avec succès !`);
  };

  const handleMarkAsPaid = (id) => {
    setInvoices((prev) =>
      prev.map((inv) => (inv.id === id ? { ...inv, status: 'PAID' } : inv))
    );
    toast.success(`Facture ${id} marquée comme payée.`);
  };

  const filteredInvoices = invoices.filter((inv) => {
    const matchesStatus = statusFilter === 'ALL' || inv.status === statusFilter;
    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      inv.id.toLowerCase().includes(q) ||
      inv.client.toLowerCase().includes(q) ||
      inv.description.toLowerCase().includes(q);
    return matchesStatus && matchesSearch;
  });

  return (
    <div className="space-y-6">
      {/* Bloc principal */}
      <div className="bg-white p-6 rounded-2xl border border-stone-200 space-y-5 print:hidden">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-bold text-stone-950">Facturation B2B & Contrats Campus</h2>
            <p className="text-xs text-stone-500 mt-0.5">
              Historique des factures d’installation et de maintenance pour les universités, flottes et institutions.
            </p>
          </div>

          <button
            type="button"
            onClick={() => setShowCreateModal(true)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-stone-950 hover:bg-stone-800 !text-white text-xs font-semibold transition shadow-2xs self-start sm:self-auto"
          >
            <Plus className="w-4 h-4 text-amber-400" />
            <span className="!text-white">Nouvelle Facture</span>
          </button>
        </div>

        {/* Filtres et Recherche */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-stone-100">
          <div className="flex gap-2">
            {[
              { id: 'ALL', label: `Toutes (${invoices.length})` },
              { id: 'PAID', label: 'Payées' },
              { id: 'PENDING', label: 'En attente' },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setStatusFilter(tab.id)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition ${
                  statusFilter === tab.id
                    ? 'bg-stone-950 !text-white'
                    : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-stone-400 absolute left-3 top-2.5" />
            <input
              type="text"
              style={{ fontSize: '16px' }}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Rechercher facture ou client..."
              className="w-full pl-9 pr-3 py-1.5 rounded-xl bg-stone-50 border border-stone-200 text-xs focus:outline-none focus:border-amber-800"
            />
          </div>
        </div>

        {/* Liste des factures */}
        <div className="space-y-3">
          {filteredInvoices.map((inv) => (
            <div
              key={inv.id}
              className="p-4 rounded-xl bg-stone-50 border border-stone-200 hover:border-amber-800/40 transition flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs"
            >
              <div className="flex items-start gap-3">
                <div className="w-9 h-9 rounded-xl bg-amber-900/10 text-amber-800 flex items-center justify-center shrink-0 mt-0.5">
                  <FileText className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <p className="font-bold text-stone-950 text-sm">
                      {inv.id} • {inv.client}
                    </p>
                    <span
                      className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        inv.status === 'PAID'
                          ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                          : 'bg-amber-50 text-amber-800 border border-amber-200'
                      }`}
                    >
                      {inv.status === 'PAID' ? (
                        <>
                          <CheckCircle2 className="w-3 h-3" /> Payée
                        </>
                      ) : (
                        <>
                          <Clock className="w-3 h-3" /> En attente
                        </>
                      )}
                    </span>
                  </div>
                  <p className="text-stone-600 mt-0.5">{inv.description}</p>
                  <p className="text-[11px] text-stone-400 mt-1">Émise le {inv.date}</p>
                </div>
              </div>

              <div className="flex items-center justify-between sm:justify-end gap-2.5 pt-2 sm:pt-0 border-t sm:border-t-0 border-stone-200/70 shrink-0">
                <span className="font-extrabold text-sm text-stone-950 mr-1">{inv.amount}</span>

                {inv.status === 'PENDING' && (
                  <button
                    type="button"
                    onClick={() => handleMarkAsPaid(inv.id)}
                    className="px-2.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 !text-white font-semibold transition"
                  >
                    Valider paiement
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setPreviewInvoice(inv)}
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white border border-stone-300 text-stone-800 font-semibold hover:bg-stone-100 transition"
                >
                  <Download className="w-3.5 h-3.5 text-amber-800" /> PDF
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* MODALE 1 : CRÉER UNE FACTURE B2B */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 print:hidden">
          <div className="bg-white rounded-3xl p-6 max-w-md w-full border border-stone-200 shadow-2xl space-y-4 relative">
            <button
              type="button"
              onClick={() => setShowCreateModal(false)}
              className="absolute right-4 top-4 p-1.5 rounded-full hover:bg-stone-100 text-stone-500"
            >
              <X className="w-4 h-4" />
            </button>

            <div>
              <h3 className="text-lg font-bold text-stone-950">Émettre une facture B2B</h3>
              <p className="text-xs text-stone-500">Installation matériel ou abonnement maintenance RDC</p>
            </div>

            <form onSubmit={handleCreateInvoice} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  Client / Établissement *
                </label>
                <input
                  type="text"
                  required
                  style={{ fontSize: '16px' }}
                  value={newInvoice.client}
                  onChange={(e) => setNewInvoice({ ...newInvoice, client: e.target.value })}
                  placeholder="Ex: Université Protestante au Congo (UPC)"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
                />
              </div>

                      <div>
                <label className="block text-xs font-semibold text-stone-600 mb-1">
                  Désignation de la prestation *
                </label>
                <input
                  type="text"
                  required
                  style={{ fontSize: '16px' }}
                  value={newInvoice.description}
                  onChange={(e) => setNewInvoice({ ...newInvoice, description: e.target.value })}
                  placeholder="Ex: Déploiement 10 bornes Wi-Fi & Portail Captif"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm focus:outline-none focus:border-amber-800"
                />
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="col-span-2">
                  <label className="block text-xs font-semibold text-stone-600 mb-1">Montant *</label>
                  <input
                    type="text"
                    required
                    style={{ fontSize: '16px' }}
                    value={newInvoice.amount}
                    onChange={(e) => setNewInvoice({ ...newInvoice, amount: e.target.value })}
                    placeholder="Ex: 1 500"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-600 mb-1">Devise</label>
                  <select
                    value={newInvoice.currency}
                    onChange={(e) => setNewInvoice({ ...newInvoice, currency: e.target.value })}
                    className="w-full px-3 py-2.5 rounded-xl bg-stone-50 border border-stone-300 text-sm"
                  >
                    <option value="USD">USD</option>
                    <option value="CDF">CDF</option>
                  </select>
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-xl bg-stone-950 hover:bg-stone-800 !text-white font-semibold text-sm transition"
              >
                Générer la facture
              </button>
            </form>
          </div>
        </div>
      )}

      {/* MODALE 2 : APERÇU IMPRIMABLE / EXPORT PDF */}
      {previewInvoice && (
        <div className="fixed inset-0 z-50 bg-stone-950/60 backdrop-blur-xs flex items-center justify-center p-4 print:static print:bg-white print:p-0">
          <div className="bg-white rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-stone-200 shadow-2xl space-y-6 relative print:shadow-none print:border-none">
            <button
              type="button"
              onClick={() => setPreviewInvoice(null)}
              className="absolute right-4 top-4 p-1.5 rounded-full hover:bg-stone-100 text-stone-500 print:hidden"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-start justify-between border-b border-stone-200 pb-4">
              <div>
                <p className="font-black text-lg text-stone-950">WIMO INFRASTRUCTURE RDC</p>
                <p className="text-xs text-stone-500">Gombe, Kinshasa • contact@wimo.cd</p>
              </div>
              <div className="text-right">
                <span className="text-xs font-mono font-bold text-amber-800">{previewInvoice.id}</span>
                <p className="text-[11px] text-stone-500 mt-0.5">{previewInvoice.date}</p>
              </div>
            </div>

            <div>
              <p className="text-[11px] uppercase font-bold text-stone-400 flex items-center gap-1">
                <Building2 className="w-3.5 h-3.5" /> Facturé à :
              </p>
              <p className="font-bold text-base text-stone-950">{previewInvoice.client}</p>
            </div>

            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-2 text-xs">
              <div className="flex justify-between font-bold text-stone-700 border-b border-stone-200 pb-2">
                <span>Désignation</span>
                <span>Total</span>
              </div>
              <div className="flex justify-between items-center pt-1">
                <span className="text-stone-800">{previewInvoice.description}</span>
                <span className="font-extrabold text-sm text-stone-950">{previewInvoice.amount}</span>
              </div>
            </div>

            <div className="flex justify-end gap-2 print:hidden">
              <button
                type="button"
                onClick={() => window.print()}
                className="px-4 py-2.5 rounded-xl bg-stone-950 hover:bg-stone-800 !text-white text-xs font-semibold flex items-center gap-2"
              >
                <Printer className="w-4 h-4 text-amber-400" />
                <span className="!text-white">Imprimer / Enregistrer PDF</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
