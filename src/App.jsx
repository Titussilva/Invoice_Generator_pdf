import React, { useState } from 'react';
import AppHeader from './components/AppHeader';
import InvoiceForm from './components/InvoiceForm';
import LineItemsTable from './components/ListItemsTable';
import InvoicePreview from './components/InvoicePreview';
import ActionBar from './components/ActionBar';
import { useInvoice } from './hooks/useInvoice';
import './styles/index.css';

export default function App() {
  const [showPreview, setShowPreview] = useState(true);
  const {
    invoice,
    updateField,
    addItem,
    updateItem,
    removeItem,
    duplicateItem,
    resetInvoice,
    totals,
  } = useInvoice();

  return (
    <div className="min-h-screen flex flex-col">
      <AppHeader onReset={resetInvoice} />

      <main className="flex-1 flex flex-col lg:flex-row gap-0 overflow-hidden">
        {/* Left Panel — Editor */}
        <div className="no-print lg:w-[420px] xl:w-[460px] shrink-0 bg-paper-100 border-r border-ink-200 overflow-y-auto">
          <div className="p-6">
            {/* Form heading */}
            <div className="mb-6">
              <h2 className="font-serif text-2xl text-ink-900">Build Invoice</h2>
              <p className="text-ink-400 text-xs mt-1 font-mono">Fill in the details on the left, preview updates live →</p>
            </div>

            {/* Invoice details */}
            <InvoiceForm invoice={invoice} onUpdate={updateField} />
          </div>
        </div>

        {/* Right Panel — Preview + Items */}
        <div className="flex-1 overflow-y-auto bg-ink-100/30">
          {/* Line Items Editor */}
          <div className="no-print bg-white border-b border-ink-200 px-6 py-5 shadow-sm">
            <LineItemsTable
              items={invoice.items}
              onAdd={addItem}
              onUpdate={updateItem}
              onRemove={removeItem}
              onDuplicate={duplicateItem}
              currency={invoice.currency}
              totals={totals}
            />
          </div>

          {/* Live Preview */}
          {showPreview && (
            <div className="p-6">
              <div className="flex items-center gap-2 mb-4 no-print">
                <div className="h-px flex-1 bg-ink-200"></div>
                <span className="text-xs font-mono text-ink-400 uppercase tracking-widest">Live Preview</span>
                <div className="h-px flex-1 bg-ink-200"></div>
              </div>
              <div className="invoice-preview-wrapper max-w-[800px] mx-auto shadow-2xl shadow-ink-900/20 rounded overflow-hidden ring-1 ring-ink-200">
                <InvoicePreview invoice={invoice} totals={totals} />
              </div>
            </div>
          )}
        </div>
      </main>

      <ActionBar
        invoiceNumber={invoice.invoiceNumber}
        showPreview={showPreview}
        onTogglePreview={() => setShowPreview(p => !p)}
      />
    </div>
  );
}