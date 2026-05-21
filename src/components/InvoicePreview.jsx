import React from 'react';
import { formatCurrency, formatDate } from '../utils/pdfExport';

export default function InvoicePreview({ invoice, totals }) {
  const { currency } = invoice;

  return (
    <div
      id="invoice-preview"
      className="invoice-sheet bg-white"
      style={{
        width: '100%',
        minHeight: '296mm',
        padding: '40px 48px',
        fontFamily: "'DM Sans', sans-serif",
        color: '#1e1510',
        fontSize: '13px',
        lineHeight: '1.5',
      }}
    >
      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '40px' }}>
        <div>
          <div style={{ fontSize: '28px', fontFamily: "'DM Serif Display', Georgia, serif", color: '#1e1510', letterSpacing: '-0.5px' }}>
            {invoice.senderName || 'Your Business Name'}
          </div>
          {invoice.senderEmail && (
            <div style={{ fontSize: '12px', color: '#8c7458', marginTop: '4px' }}>{invoice.senderEmail}</div>
          )}
          {invoice.senderPhone && (
            <div style={{ fontSize: '12px', color: '#8c7458' }}>{invoice.senderPhone}</div>
          )}
          {invoice.senderAddress && (
            <div style={{ fontSize: '12px', color: '#8c7458', marginTop: '2px' }}>{invoice.senderAddress}</div>
          )}
          {invoice.senderCity && (
            <div style={{ fontSize: '12px', color: '#8c7458' }}>{invoice.senderCity}</div>
          )}
        </div>

        <div style={{ textAlign: 'right' }}>
          <div style={{ fontSize: '36px', fontFamily: 'DM Mono, monospace', fontWeight: '500', color: '#d4880a', letterSpacing: '-1px' }}>
            INVOICE
          </div>
          <div style={{ fontSize: '13px', fontFamily: 'DM Mono, monospace', color: '#5c4837', marginTop: '4px' }}>
            #{invoice.invoiceNumber}
          </div>
        </div>
      </div>

      {/* Divider */}
      <div style={{ height: '2px', background: 'linear-gradient(to right, #d4880a, #e8d0b0, transparent)', marginBottom: '32px' }} />

      {/* Dates + Bill To */}
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '36px' }}>
        <div>
          <div style={{ fontSize: '10px', fontFamily: 'DM Mono, monospace', color: '#a49070', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '8px' }}>
            BILL TO
          </div>
          <div style={{ fontSize: '15px', fontWeight: '600', color: '#1e1510', fontFamily: "'DM Serif Display', Georgia, serif" }}>
            {invoice.clientName || 'Client Name'}
          </div>
          {invoice.clientEmail && (
            <div style={{ fontSize: '12px', color: '#8c7458', marginTop: '2px' }}>{invoice.clientEmail}</div>
          )}
          {invoice.clientAddress && (
            <div style={{ fontSize: '12px', color: '#8c7458', marginTop: '2px' }}>{invoice.clientAddress}</div>
          )}
          {invoice.clientCity && (
            <div style={{ fontSize: '12px', color: '#8c7458' }}>{invoice.clientCity}</div>
          )}
        </div>

        <div style={{ textAlign: 'right', minWidth: '160px' }}>
          <div style={{ marginBottom: '8px' }}>
            <div style={{ fontSize: '10px', fontFamily: 'DM Mono, monospace', color: '#a49070', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Invoice Date</div>
            <div style={{ fontSize: '13px', color: '#3d2f23', fontWeight: '500' }}>{formatDate(invoice.invoiceDate)}</div>
          </div>
          <div>
            <div style={{ fontSize: '10px', fontFamily: 'DM Mono, monospace', color: '#a49070', textTransform: 'uppercase', letterSpacing: '1.5px' }}>Due Date</div>
            <div style={{ fontSize: '13px', color: '#d4880a', fontWeight: '600' }}>{formatDate(invoice.dueDate)}</div>
          </div>
        </div>
      </div>

      {/* Items Table */}
      <table style={{ width: '100%', borderCollapse: 'collapse', marginBottom: '24px' }}>
        <thead>
          <tr style={{ borderBottom: '2px solid #3d2f23' }}>
            <th style={{ textAlign: 'left', padding: '8px 8px 8px 0', fontSize: '10px', fontFamily: 'DM Mono, monospace', color: '#8c7458', textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: '500' }}>
              Description
            </th>
            <th style={{ textAlign: 'center', padding: '8px', fontSize: '10px', fontFamily: 'DM Mono, monospace', color: '#8c7458', textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: '500', width: '60px' }}>
              Qty
            </th>
            <th style={{ textAlign: 'right', padding: '8px', fontSize: '10px', fontFamily: 'DM Mono, monospace', color: '#8c7458', textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: '500', width: '100px' }}>
              Rate
            </th>
            <th style={{ textAlign: 'right', padding: '8px 0 8px 8px', fontSize: '10px', fontFamily: 'DM Mono, monospace', color: '#8c7458', textTransform: 'uppercase', letterSpacing: '1.5px', fontWeight: '500', width: '110px' }}>
              Amount
            </th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item, idx) => {
            const amount = (parseFloat(item.quantity) || 0) * (parseFloat(item.rate) || 0);
            return (
              <tr key={item.id} style={{ borderBottom: '1px solid #e8e0d0', background: idx % 2 === 0 ? 'white' : '#fdfcfa', pageBreakInside: 'avoid' }}>
                <td style={{ padding: '10px 8px 10px 0', color: '#1e1510', fontSize: '13px' }}>
                  {item.description || <span style={{ color: '#bfb09a' }}>—</span>}
                </td>
                <td style={{ padding: '10px 8px', textAlign: 'center', fontFamily: 'DM Mono, monospace', fontSize: '13px', color: '#3d2f23' }}>
                  {item.quantity}
                </td>
                <td style={{ padding: '10px 8px', textAlign: 'right', fontFamily: 'DM Mono, monospace', fontSize: '13px', color: '#3d2f23' }}>
                  {formatCurrency(parseFloat(item.rate) || 0, currency)}
                </td>
                <td style={{ padding: '10px 0 10px 8px', textAlign: 'right', fontFamily: 'DM Mono, monospace', fontSize: '13px', fontWeight: '500', color: '#1e1510' }}>
                  {formatCurrency(amount, currency)}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>

      {/* Totals */}
      <div style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '36px', pageBreakInside: 'avoid' }}>
        <div style={{ width: '220px' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: '1px solid #e8e0d0' }}>
            <span style={{ color: '#8c7458', fontSize: '13px' }}>Subtotal</span>
            <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '13px', color: '#3d2f23' }}>{formatCurrency(totals.subtotal, currency)}</span>
          </div>
          {totals.discountAmount > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: '1px solid #e8e0d0' }}>
              <span style={{ color: '#5a8a5a', fontSize: '13px' }}>Discount ({invoice.discount}%)</span>
              <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '13px', color: '#5a8a5a' }}>−{formatCurrency(totals.discountAmount, currency)}</span>
            </div>
          )}
          {parseFloat(invoice.taxRate) > 0 && (
            <div style={{ display: 'flex', justifyContent: 'space-between', padding: '5px 0', borderBottom: '1px solid #e8e0d0' }}>
              <span style={{ color: '#8c7458', fontSize: '13px' }}>Tax ({invoice.taxRate}%)</span>
              <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '13px', color: '#3d2f23' }}>{formatCurrency(totals.taxAmount, currency)}</span>
            </div>
          )}
          <div style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0 4px', borderTop: '2px solid #1e1510', marginTop: '4px' }}>
            <span style={{ fontFamily: "'DM Serif Display', Georgia, serif", fontSize: '16px', color: '#1e1510' }}>Total Due</span>
            <span style={{ fontFamily: 'DM Mono, monospace', fontSize: '18px', fontWeight: '600', color: '#d4880a' }}>{formatCurrency(totals.grandTotal, currency)}</span>
          </div>
        </div>
      </div>

      {/* Notes */}
      {invoice.notes && (
        <div style={{ borderTop: '1px solid #e8e0d0', paddingTop: '20px', marginTop: '20px', pageBreakInside: 'avoid' }}>
          <div style={{ fontSize: '10px', fontFamily: 'DM Mono, monospace', color: '#a49070', textTransform: 'uppercase', letterSpacing: '1.5px', marginBottom: '6px' }}>
            Notes & Payment Terms
          </div>
          <div style={{ fontSize: '12px', color: '#5c4837', lineHeight: '1.7', whiteSpace: 'pre-wrap' }}>
            {invoice.notes}
          </div>
        </div>
      )}

      {/* Footer */}
      <div style={{ marginTop: 'auto', paddingTop: '48px', borderTop: '1px solid #e8e0d0', display: 'flex', justifyContent: 'space-between', alignItems: 'center', pageBreakInside: 'avoid' }}>
        <div style={{ fontSize: '11px', color: '#bfb09a', fontFamily: 'DM Mono, monospace' }}>
          {invoice.invoiceNumber}
        </div>
        <div style={{ fontSize: '11px', color: '#bfb09a' }}>
          Thank you for your business
        </div>
        <div style={{ fontSize: '11px', color: '#bfb09a', fontFamily: 'DM Mono, monospace' }}>
          {formatDate(invoice.invoiceDate)}
        </div>
      </div>
    </div>
  );
}