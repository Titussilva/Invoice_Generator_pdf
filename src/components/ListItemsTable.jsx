import React from 'react';
import { Plus, Trash2, Copy } from 'lucide-react';
import { formatCurrency } from '../utils/pdfExport';

function LineItem({ item, onUpdate, onRemove, onDuplicate, currency, isOnly }) {
  const amount = (parseFloat(item.quantity) || 0) * (parseFloat(item.rate) || 0);

  return (
    <tr className="line-row group border-b border-ink-100 hover:bg-paper-100 transition-colors">
      <td className="py-2.5 pr-3 pl-1">
        <input
          className="w-full bg-transparent border-b border-transparent group-hover:border-ink-200 focus:border-accent-500 py-0.5 text-sm text-ink-800 placeholder-ink-300 focus:outline-none transition-colors"
          value={item.description}
          onChange={e => onUpdate(item.id, 'description', e.target.value)}
          placeholder="Item description..."
        />
      </td>
      <td className="py-2.5 px-2 w-20">
        <input
          type="number"
          min="0"
          step="0.5"
          className="w-full bg-transparent border-b border-transparent group-hover:border-ink-200 focus:border-accent-500 py-0.5 text-sm text-ink-800 text-center focus:outline-none transition-colors font-mono"
          value={item.quantity}
          onChange={e => onUpdate(item.id, 'quantity', e.target.value)}
        />
      </td>
      <td className="py-2.5 px-2 w-28">
        <div className="relative">
          <span className="absolute left-0 top-0.5 text-ink-400 text-sm font-mono">{currency}</span>
          <input
            type="number"
            min="0"
            step="0.01"
            className="w-full bg-transparent border-b border-transparent group-hover:border-ink-200 focus:border-accent-500 py-0.5 pl-4 text-sm text-ink-800 text-right focus:outline-none transition-colors font-mono"
            value={item.rate}
            onChange={e => onUpdate(item.id, 'rate', e.target.value)}
          />
        </div>
      </td>
      <td className="py-2.5 pl-2 pr-1 w-28 text-right">
        <span className="text-sm font-mono font-medium text-ink-800">
          {formatCurrency(amount, currency)}
        </span>
      </td>
      <td className="py-2.5 pl-1 w-16">
        <div className="row-actions flex items-center gap-1 justify-end">
          <button
            onClick={() => onDuplicate(item.id)}
            className="p-1 rounded hover:bg-ink-100 text-ink-300 hover:text-ink-600 transition-colors"
            title="Duplicate"
          >
            <Copy size={12} />
          </button>
          <button
            onClick={() => onRemove(item.id)}
            disabled={isOnly}
            className="p-1 rounded hover:bg-red-50 text-ink-300 hover:text-red-500 transition-colors disabled:opacity-20 disabled:cursor-not-allowed"
            title="Remove"
          >
            <Trash2 size={12} />
          </button>
        </div>
      </td>
    </tr>
  );
}

export default function LineItemsTable({ items, onAdd, onUpdate, onRemove, onDuplicate, currency, totals }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-mono text-xs font-medium text-ink-500 uppercase tracking-widest">Line Items</h3>
        <button
          onClick={onAdd}
          className="flex items-center gap-1.5 text-xs font-mono text-accent-600 hover:text-accent-500 transition-colors px-2 py-1 rounded hover:bg-accent-400/10"
        >
          <Plus size={12} />
          Add Item
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full">
          <thead>
            <tr className="border-b-2 border-ink-200">
              <th className="text-left pb-2 pl-1 text-xs font-mono font-medium text-ink-400 uppercase tracking-wider">Description</th>
              <th className="text-center pb-2 px-2 text-xs font-mono font-medium text-ink-400 uppercase tracking-wider w-20">Qty</th>
              <th className="text-right pb-2 px-2 text-xs font-mono font-medium text-ink-400 uppercase tracking-wider w-28">Rate</th>
              <th className="text-right pb-2 pr-1 text-xs font-mono font-medium text-ink-400 uppercase tracking-wider w-28">Amount</th>
              <th className="w-16"></th>
            </tr>
          </thead>
          <tbody>
            {items.map(item => (
              <LineItem
                key={item.id}
                item={item}
                onUpdate={onUpdate}
                onRemove={onRemove}
                onDuplicate={onDuplicate}
                currency={currency}
                isOnly={items.length === 1}
              />
            ))}
          </tbody>
        </table>
      </div>

      {/* Totals */}
      <div className="mt-4 ml-auto max-w-xs space-y-2">
        <div className="flex justify-between text-sm text-ink-600">
          <span className="font-sans">Subtotal</span>
          <span className="font-mono">{formatCurrency(totals.subtotal, currency)}</span>
        </div>
        {totals.discountAmount > 0 && (
          <div className="flex justify-between text-sm text-green-700">
            <span className="font-sans">Discount</span>
            <span className="font-mono">− {formatCurrency(totals.discountAmount, currency)}</span>
          </div>
        )}
        <div className="flex justify-between text-sm text-ink-600">
          <span className="font-sans">Tax</span>
          <span className="font-mono">{formatCurrency(totals.taxAmount, currency)}</span>
        </div>
        <div className="flex justify-between border-t-2 border-ink-800 pt-2">
          <span className="font-serif text-base text-ink-900">Total Due</span>
          <span className="font-mono font-medium text-ink-900 text-lg">{formatCurrency(totals.grandTotal, currency)}</span>
        </div>
      </div>
    </div>
  );
}