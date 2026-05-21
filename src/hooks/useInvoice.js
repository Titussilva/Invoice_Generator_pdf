import { useState, useEffect, useMemo } from 'react';

const LOCAL_STORAGE_KEY = 'invoice_generator_data';

const DEFAULT_INVOICE = {
  invoiceNumber: 'INV-1001',
  currency: '₹',
  invoiceDate: new Date().toISOString().split('T')[0],
  dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0],
  senderName: 'Titus Technologies',
  senderEmail: 'hello@titustechnologies.com',
  senderPhone: '+91 98765 43210',
  senderAddress: 'Madurai, Tamil Nadu',
  senderCity: 'Madurai, Tamil Nadu 625001',
  clientName: '',
  clientEmail: '',
  clientAddress: '',
  clientCity: '',
  taxRate: 18,
  discount: 0,
  notes: 'Payment due within 30 days. Bank transfer preferred.',
  items: [
    {
      id: 1,
      description: 'Consulting Services',
      quantity: 1,
      rate: 1500,
    },
  ],
};

export function useInvoice() {
  const [invoice, setInvoice] = useState(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return { ...DEFAULT_INVOICE, ...parsed };
      }
    } catch (e) {
      console.error('Failed to load invoice from localStorage', e);
    }
    return DEFAULT_INVOICE;
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(invoice));
    } catch (e) {
      console.error('Failed to save invoice to localStorage', e);
    }
  }, [invoice]);

  const updateField = (field, value) => {
    setInvoice(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  const addItem = () => {
    setInvoice(prev => ({
      ...prev,
      items: [
        ...prev.items,
        {
          id: Date.now(),
          description: '',
          quantity: 1,
          rate: 0,
        },
      ],
    }));
  };

  const updateItem = (id, field, value) => {
    setInvoice(prev => ({
      ...prev,
      items: prev.items.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const removeItem = (id) => {
    setInvoice(prev => ({
      ...prev,
      items: prev.items.filter(item => item.id !== id),
    }));
  };

  const duplicateItem = (id) => {
    setInvoice(prev => {
      const targetIndex = prev.items.findIndex(item => item.id === id);
      if (targetIndex === -1) return prev;
      
      const targetItem = prev.items[targetIndex];
      const duplicated = {
        ...targetItem,
        id: Date.now(),
      };
      
      const newItems = [...prev.items];
      newItems.splice(targetIndex + 1, 0, duplicated);
      
      return {
        ...prev,
        items: newItems,
      };
    });
  };

  const resetInvoice = () => {
    if (window.confirm('Are you sure you want to start a new invoice? This will reset all fields.')) {
      setInvoice(DEFAULT_INVOICE);
    }
  };

  const totals = useMemo(() => {
    const subtotal = invoice.items.reduce((acc, item) => {
      const q = parseFloat(item.quantity) || 0;
      const r = parseFloat(item.rate) || 0;
      return acc + q * r;
    }, 0);

    const discountPct = parseFloat(invoice.discount) || 0;
    const discountAmount = subtotal * (discountPct / 100);

    const afterDiscount = subtotal - discountAmount;
    const taxPct = parseFloat(invoice.taxRate) || 0;
    const taxAmount = afterDiscount * (taxPct / 100);

    const grandTotal = afterDiscount + taxAmount;

    return {
      subtotal,
      discountAmount,
      taxAmount,
      grandTotal,
    };
  }, [invoice.items, invoice.discount, invoice.taxRate]);

  return {
    invoice,
    updateField,
    addItem,
    updateItem,
    removeItem,
    duplicateItem,
    resetInvoice,
    totals,
  };
}