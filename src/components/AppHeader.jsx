import React from 'react';
import { FileText, RotateCcw } from 'lucide-react';

export default function AppHeader({ onReset }) {
  return (
    <header className="no-print bg-ink-900 text-paper-100 px-6 py-4 flex items-center justify-between sticky top-0 z-50 shadow-lg">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 bg-accent-500 rounded flex items-center justify-center">
          <FileText size={16} className="text-white" />
        </div>
        <div>
          <h1 className="font-serif text-xl leading-none text-paper-50">InvoiceForge</h1>
          <p className="text-ink-400 text-xs mt-0.5 font-mono">Professional Invoice Builder</p>
        </div>
      </div>
      <button
        onClick={onReset}
        className="flex items-center gap-2 text-ink-300 hover:text-paper-100 text-xs font-mono transition-colors px-3 py-1.5 rounded border border-ink-700 hover:border-ink-500"
      >
        <RotateCcw size={12} />
        New Invoice
      </button>
    </header>
  );
}