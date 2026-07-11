/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { SavedDocument } from '../types';
import { downloadConsentPDF } from '../utils/pdfGenerator';
import { FileText, Download, Trash2, Calendar, ShieldCheck, Search, Users } from 'lucide-react';

export default function HistoryLog() {
  const [history, setHistory] = useState<SavedDocument[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  // Load history from localStorage
  const loadHistory = () => {
    try {
      const stored = localStorage.getItem('smile_dental_consents');
      if (stored) {
        setHistory(JSON.parse(stored));
      } else {
        setHistory([]);
      }
    } catch (e) {
      console.error('Failed to load consent history:', e);
    }
  };

  useEffect(() => {
    loadHistory();
    // Add custom listener for updating history when a new one is saved
    window.addEventListener('consent-saved', loadHistory);
    return () => {
      window.removeEventListener('consent-saved', loadHistory);
    };
  }, []);

  const handleDownload = (doc: SavedDocument) => {
    downloadConsentPDF({
      documentId: doc.id,
      patientInfo: doc.patientInfo,
      signedConsents: doc.signedConsents,
      verificationHash: doc.verificationHash,
      timestamp: doc.timestamp,
    });
  };

  const handleDelete = (id: string) => {
    if (confirm('Are you sure you want to delete this signature record from this browser session history? This will delete the local e-signature proof.')) {
      try {
        const stored = localStorage.getItem('smile_dental_consents');
        if (stored) {
          const parsed: SavedDocument[] = JSON.parse(stored);
          const updated = parsed.filter((d) => d.id !== id);
          localStorage.setItem('smile_dental_consents', JSON.stringify(updated));
          loadHistory();
        }
      } catch (e) {
        console.error('Failed to delete history record:', e);
      }
    }
  };

  const filteredHistory = history.filter((doc) => {
    const term = searchTerm.toLowerCase();
    return (
      doc.patientInfo.fullName.toLowerCase().includes(term) ||
      doc.patientInfo.email.toLowerCase().includes(term) ||
      doc.verificationHash.toLowerCase().includes(term) ||
      doc.id.toLowerCase().includes(term)
    );
  });

  return (
    <div id="history-log-panel" className="bg-white rounded-2xl border border-slate-100 p-6 shadow-sm space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <h3 className="text-lg font-semibold text-slate-800 flex items-center gap-2">
            <span className="p-1.5 bg-slate-50 rounded-lg text-slate-600">
              <Users className="h-5 w-5" />
            </span>
            Clinical Registration Records
          </h3>
          <p className="text-xs text-slate-500 mt-1">
            Browse and auditing historically signed consent transactions completed on this workstation.
          </p>
        </div>

        {/* Search bar */}
        {history.length > 0 && (
          <div className="relative max-w-xs w-full">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Search className="h-4 w-4" />
            </div>
            <input
              id="history-search"
              type="text"
              placeholder="Search by name, email, hash..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="block w-full pl-9 pr-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl text-xs focus:bg-white focus:outline-none focus:ring-2 focus:ring-teal-500/20 focus:border-teal-500 transition-all"
            />
          </div>
        )}
      </div>

      {history.length === 0 ? (
        <div className="py-12 text-center text-slate-400 max-w-md mx-auto space-y-3">
          <div className="w-12 h-12 bg-slate-50 rounded-full flex items-center justify-center mx-auto text-slate-300">
            <FileText className="h-6 w-6" />
          </div>
          <p className="text-sm font-medium text-slate-600">No Signature Records Found</p>
          <p className="text-xs">
            Complete the clinical wizard steps above to sign consents, generate time-stamped certified PDFs, and establish audit history records.
          </p>
        </div>
      ) : filteredHistory.length === 0 ? (
        <div className="py-8 text-center text-slate-400">
          <p className="text-xs">No matching patient records found for "{searchTerm}".</p>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse" id="history-table">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-semibold text-slate-400 uppercase tracking-wider bg-slate-50/50">
                <th className="py-3 px-4 rounded-l-lg">Patient Profile</th>
                <th className="py-3 px-4">Consents Signed</th>
                <th className="py-3 px-4">Verification Hash</th>
                <th className="py-3 px-4">Date Signed</th>
                <th className="py-3 px-4 text-right rounded-r-lg">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredHistory.map((doc) => (
                <tr key={doc.id} className="hover:bg-slate-50/40 transition-colors group">
                  {/* Profile */}
                  <td className="py-4 px-4">
                    <div className="font-semibold text-slate-800 text-sm">{doc.patientInfo.fullName}</div>
                    <div className="text-slate-400 text-[11px] mt-0.5">{doc.patientInfo.email}</div>
                  </td>
                  {/* Consents */}
                  <td className="py-4 px-4 max-w-xs">
                    <div className="flex flex-wrap gap-1.5">
                      {doc.signedConsents.map((c) => (
                        <span
                          key={c.consentId}
                          className="px-2 py-0.5 bg-teal-50 text-teal-700 text-[10px] font-medium rounded-full border border-teal-100"
                        >
                          {c.consentId === 'general' && 'General Care'}
                          {c.consentId === 'endodontic' && 'Root Canal'}
                          {c.consentId === 'prosthodontic' && 'Crown & Bridge'}
                          {c.consentId === 'extraction' && 'Extraction'}
                          {c.consentId === 'whitening' && 'Whitening'}
                          {c.consentId === 'hipaa' && 'HIPAA Privacy'}
                          {c.consentId === 'financial' && 'Financial Policy'}
                        </span>
                      ))}
                    </div>
                  </td>
                  {/* Verification Key */}
                  <td className="py-4 px-4 font-mono text-[10px] text-teal-600 font-semibold bg-teal-50/10 rounded px-2 py-1 max-w-[150px] truncate">
                    <span className="flex items-center gap-1">
                      <ShieldCheck className="h-3 w-3 shrink-0" />
                      {doc.verificationHash}
                    </span>
                  </td>
                  {/* Timestamp */}
                  <td className="py-4 px-4 text-slate-500 font-medium">
                    <span className="flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      {doc.timestamp.replace('T', ' ').substring(0, 16)}
                    </span>
                  </td>
                  {/* Actions */}
                  <td className="py-4 px-4 text-right">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        id={`history-download-${doc.id}`}
                        onClick={() => handleDownload(doc)}
                        title="Re-download certified PDF"
                        className="p-2 text-teal-600 hover:text-teal-700 hover:bg-teal-50 rounded-xl transition-all cursor-pointer"
                      >
                        <Download className="h-4 w-4" />
                      </button>
                      <button
                        id={`history-delete-${doc.id}`}
                        onClick={() => handleDelete(doc.id)}
                        title="Remove record"
                        className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition-all cursor-pointer"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
