import React from 'react';
import { X, FileText, Building, ShieldCheck, Calendar, DollarSign } from 'lucide-react';
import { SourceDocument } from '../engine/types.ts';

interface SourceDocumentModalProps {
  document: SourceDocument | null;
  onClose: () => void;
}

export const SourceDocumentModal: React.FC<SourceDocumentModalProps> = ({ document, onClose }) => {
  if (!document) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col">
        {/* Modal Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-slate-900/50 sticky top-0 z-10 backdrop-blur">
          <div className="flex items-center space-x-3">
            <div className="p-2 bg-indigo-500/10 rounded-lg border border-indigo-500/20 text-indigo-400">
              <FileText className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-slate-100 text-base">{document.title}</h3>
              <div className="text-xs text-slate-400 font-mono">Document #{document.docNumber}</div>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-slate-200 hover:bg-slate-800 transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Realistic Enterprise Source Document Sheet */}
        <div className="p-6 space-y-6">
          {/* Paper-styled Document Container */}
          <div className="bg-slate-950 border border-slate-800 rounded-xl p-6 shadow-inner relative overflow-hidden font-sans">
            {/* Watermark / Badge */}
            <div className="absolute top-4 right-4 flex items-center space-x-1.5 bg-emerald-950/60 border border-emerald-800/60 text-emerald-300 text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Official Business Record</span>
            </div>

            {/* Document Header */}
            <div className="grid grid-cols-2 gap-4 pb-6 border-b border-slate-800">
              <div>
                <div className="text-xs uppercase text-slate-400 tracking-wider font-semibold">From / Issuer</div>
                <div className="font-bold text-slate-200 text-sm mt-1 flex items-center space-x-1.5">
                  <Building className="w-3.5 h-3.5 text-indigo-400" />
                  <span>{document.issuer}</span>
                </div>
              </div>

              <div>
                <div className="text-xs uppercase text-slate-400 tracking-wider font-semibold">To / Recipient</div>
                <div className="font-bold text-slate-200 text-sm mt-1">{document.recipient}</div>
              </div>

              <div className="mt-2">
                <div className="text-xs uppercase text-slate-400 tracking-wider font-semibold">Date of Record</div>
                <div className="font-mono text-sm text-slate-300 mt-0.5 flex items-center space-x-1">
                  <Calendar className="w-3.5 h-3.5 text-slate-400" />
                  <span>{document.date}</span>
                </div>
              </div>

              <div className="mt-2">
                <div className="text-xs uppercase text-slate-400 tracking-wider font-semibold">Total Transaction Amount</div>
                <div className="font-mono text-lg font-extrabold text-emerald-400 mt-0.5 flex items-center space-x-0.5">
                  <DollarSign className="w-4 h-4" />
                  <span>{document.totalAmount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                </div>
              </div>
            </div>

            {/* Itemized Details / Schedules */}
            <div className="py-4 border-b border-slate-800/80">
              <div className="text-xs font-semibold text-indigo-400 uppercase tracking-wider mb-3">
                Transaction Breakdown & Verification Details
              </div>
              <div className="bg-slate-900/60 border border-slate-800 rounded-lg p-3 space-y-2 text-xs">
                {Object.entries(document.details).map(([key, val]) => (
                  <div key={key} className="flex justify-between items-start gap-4">
                    <span className="text-slate-400 capitalize font-medium">
                      {key.replace(/([A-Z])/g, ' $1')}:
                    </span>
                    <span className="font-mono text-slate-200 text-right font-semibold">
                      {typeof val === 'object' ? JSON.stringify(val, null, 2) : String(val)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Internal Audit Notes & GAAP References */}
            {document.notes && (
              <div className="mt-4 p-3 bg-amber-950/20 border border-amber-800/40 rounded-lg text-xs text-amber-300/90 leading-relaxed">
                <strong>Accounting / Audit Note: </strong>
                {document.notes}
              </div>
            )}
          </div>
        </div>

        {/* Modal Footer */}
        <div className="px-6 py-3 border-t border-slate-800 bg-slate-900/50 flex justify-end space-x-3">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg text-xs font-semibold shadow-md transition cursor-pointer"
          >
            Close & Return to Workbench
          </button>
        </div>
      </div>
    </div>
  );
};
