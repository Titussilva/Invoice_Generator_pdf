import React from 'react';
import { Building2, User, FileDigit, Calendar } from 'lucide-react';

function Section({ icon: Icon, title, children }) {
  return (
    <div className="mb-6">
      <div className="flex items-center gap-2 mb-4">
        <Icon size={14} className="text-accent-500" />
        <h3 className="font-mono text-xs font-medium text-ink-500 uppercase tracking-widest">{title}</h3>
      </div>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <div>
      <label className="block text-xs text-ink-400 mb-1 font-mono">{label}</label>
      {children}
    </div>
  );
}

export default function InvoiceForm({ invoice, onUpdate }) {
  const currencies = ['₹', '$', '€', '£', '¥'];

  return (
    <div className="space-y-1">
      {/* Invoice Meta */}
      <Section icon={FileDigit} title="Invoice Details">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Invoice No.">
            <input
              className="field-input-box font-mono"
              value={invoice.invoiceNumber}
              onChange={e => onUpdate('invoiceNumber', e.target.value)}
              placeholder="INV-2024-0001"
            />
          </Field>
          <Field label="Currency">
            <select
              className="field-input-box"
              value={invoice.currency}
              onChange={e => onUpdate('currency', e.target.value)}
            >
              {currencies.map(c => (
                <option key={c} value={c}>{c}</option>
              ))}
            </select>
          </Field>
        </div>
        <div className="grid grid-cols-2 gap-3">
          <Field label="Invoice Date">
            <input
              type="date"
              className="field-input-box"
              value={invoice.invoiceDate}
              onChange={e => onUpdate('invoiceDate', e.target.value)}
            />
          </Field>
          <Field label="Due Date">
            <input
              type="date"
              className="field-input-box"
              value={invoice.dueDate}
              onChange={e => onUpdate('dueDate', e.target.value)}
            />
          </Field>
        </div>
      </Section>

      <div className="border-t border-ink-100 pt-6">
        <Section icon={Building2} title="From (Your Details)">
          <Field label="Business / Your Name">
            <input
              className="field-input-box"
              value={invoice.senderName}
              onChange={e => onUpdate('senderName', e.target.value)}
              placeholder="Acme Studios"
            />
          </Field>
          <Field label="Email">
            <input
              type="email"
              className="field-input-box"
              value={invoice.senderEmail}
              onChange={e => onUpdate('senderEmail', e.target.value)}
              placeholder="hello@acmestudios.com"
            />
          </Field>
          <Field label="Phone">
            <input
              className="field-input-box"
              value={invoice.senderPhone}
              onChange={e => onUpdate('senderPhone', e.target.value)}
              placeholder="+91 98765 43210"
            />
          </Field>
          <Field label="Street Address">
            <input
              className="field-input-box"
              value={invoice.senderAddress}
              onChange={e => onUpdate('senderAddress', e.target.value)}
              placeholder="123 Maker Street"
            />
          </Field>
          <Field label="City, State">
            <input
              className="field-input-box"
              value={invoice.senderCity}
              onChange={e => onUpdate('senderCity', e.target.value)}
              placeholder="Mumbai, Maharashtra 400001"
            />
          </Field>
        </Section>
      </div>

      <div className="border-t border-ink-100 pt-6">
        <Section icon={User} title="Bill To (Client)">
          <Field label="Client Name">
            <input
              className="field-input-box"
              value={invoice.clientName}
              onChange={e => onUpdate('clientName', e.target.value)}
              placeholder="Client Company Ltd."
            />
          </Field>
          <Field label="Client Email">
            <input
              type="email"
              className="field-input-box"
              value={invoice.clientEmail}
              onChange={e => onUpdate('clientEmail', e.target.value)}
              placeholder="accounts@client.com"
            />
          </Field>
          <Field label="Street Address">
            <input
              className="field-input-box"
              value={invoice.clientAddress}
              onChange={e => onUpdate('clientAddress', e.target.value)}
              placeholder="456 Client Avenue"
            />
          </Field>
          <Field label="City, State">
            <input
              className="field-input-box"
              value={invoice.clientCity}
              onChange={e => onUpdate('clientCity', e.target.value)}
              placeholder="Delhi, Delhi 110001"
            />
          </Field>
        </Section>
      </div>

      <div className="border-t border-ink-100 pt-6">
        <Section icon={Calendar} title="Tax & Adjustments">
          <div className="grid grid-cols-2 gap-3">
            <Field label="Tax Rate (%)">
              <input
                type="number"
                min="0"
                max="100"
                step="0.5"
                className="field-input-box font-mono"
                value={invoice.taxRate}
                onChange={e => onUpdate('taxRate', e.target.value)}
              />
            </Field>
            <Field label="Discount (%)">
              <input
                type="number"
                min="0"
                max="100"
                step="0.5"
                className="field-input-box font-mono"
                value={invoice.discount}
                onChange={e => onUpdate('discount', e.target.value)}
              />
            </Field>
          </div>
          <Field label="Notes / Payment Terms">
            <textarea
              className="field-input-box resize-none"
              rows={3}
              value={invoice.notes}
              onChange={e => onUpdate('notes', e.target.value)}
              placeholder="Payment due within 30 days. Bank transfer preferred."
            />
          </Field>
        </Section>
      </div>
    </div>
  );
}