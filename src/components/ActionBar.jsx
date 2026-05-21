import React, { useState } from 'react';
import { Download, Printer, Eye, EyeOff } from 'lucide-react';
import { exportToPDF } from '../utils/pdfExport';

export default function ActionBar({ invoiceNumber, showPreview, onTogglePreview }) {
  const [exporting, setExporting] = useState(false);

  const handleExport = async () => {
    setExporting(true);
    try {
      const filename = `${invoiceNumber || 'invoice'}.pdf`;
      await exportToPDF('invoice-preview', filename);
    } catch (e) {
      console.error('Export failed', e);
    } finally {
      setExporting(false);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="no-print sticky bottom-0 bg-white/90 backdrop-blur border-t border-ink-200 px-6 py-3 flex items-center justify-between z-40 shadow-[0_-4px_20px_rgba(0,0,0,0.06)]">
      <button
        onClick={onTogglePreview}
        className="flex items-center gap-2 text-sm font-mono text-ink-500 hover:text-ink-800 transition-colors"
      >
        {showPreview ? <EyeOff size={14} /> : <Eye size={14} />}
        {showPreview ? 'Hide' : 'Show'} Preview
      </button>

      <div className="flex items-center gap-2">
        <button
          onClick={handlePrint}
          className="flex items-center gap-2 px-4 py-2 rounded border border-ink-200 text-ink-600 hover:border-ink-400 hover:text-ink-800 transition-all text-sm font-mono"
        >
          <Printer size={14} />
          Print
        </button>
        <button
          onClick={handleExport}
          disabled={exporting}
          className="flex items-center gap-2 px-5 py-2 rounded bg-ink-900 text-paper-100 hover:bg-accent-600 transition-all text-sm font-mono disabled:opacity-60 disabled:cursor-wait shadow-sm"
        >
          <Download size={14} />
          {exporting ? 'Generating…' : 'Export PDF'}
        </button>
      </div>
    </div>
  );
}