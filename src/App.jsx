import { useEffect, useRef, useState } from "react";
import html2pdf from "html2pdf.js";

import InvoiceForm from "./components/InvoiceForm";
import InvoiceItems from "./components/InvoiceItems";
import InvoicePreview from "./components/InvoicePreview";

export default function App() {
  const invoiceRef = useRef();

  const [invoiceInfo, setInvoiceInfo] = useState({
    companyName: "Titus Technologies",
    companyAddress: "Madurai, Tamil Nadu",
    clientName: "",
    clientAddress: "",
    invoiceNumber: "INV-1001",
    date: new Date().toISOString().split("T")[0],
    taxRate: 18,
  });

  const [items, setItems] = useState([
    {
      id: 1,
      description: "",
      quantity: 1,
      rate: 0,
    },
  ]);

  useEffect(() => {
    localStorage.setItem("invoiceInfo", JSON.stringify(invoiceInfo));
    localStorage.setItem("invoiceItems", JSON.stringify(items));
  }, [invoiceInfo, items]);

  const handleChange = (e) => {
    setInvoiceInfo({
      ...invoiceInfo,
      [e.target.name]: e.target.value,
    });
  };

  const addItem = () => {
    setItems([
      ...items,
      {
        id: Date.now(),
        description: "",
        quantity: 1,
        rate: 0,
      },
    ]);
  };

  const updateItem = (id, field, value) => {
    setItems(
      items.map((item) =>
        item.id === id ? { ...item, [field]: value } : item
      )
    );
  };

  const deleteItem = (id) => {
    setItems(items.filter((item) => item.id !== id));
  };

  const subtotal = items.reduce(
    (acc, item) => acc + item.quantity * item.rate,
    0
  );

  const tax = subtotal * (invoiceInfo.taxRate / 100);
  const total = subtotal + tax;

  const generatePDF = () => {
    const element = invoiceRef.current;

    html2pdf()
      .set({
        margin: 0.5,
        filename: "invoice.pdf",
        image: { type: "jpeg", quality: 1 },
        html2canvas: { scale: 2 },
        jsPDF: {
          unit: "in",
          format: "a4",
          orientation: "portrait",
        },
      })
      .from(element)
      .save();
  };

  return (
    <div className="min-h-screen bg-gray-100 p-6">
      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-lg">
          <h1 className="text-3xl font-bold mb-6">
            Invoice Generator
          </h1>

          <InvoiceForm
            invoiceInfo={invoiceInfo}
            handleChange={handleChange}
          />

          <InvoiceItems
            items={items}
            addItem={addItem}
            updateItem={updateItem}
            deleteItem={deleteItem}
          />

          <div className="flex gap-4 mt-8">
            <button
              onClick={generatePDF}
              className="bg-blue-600 text-white px-6 py-3 rounded-lg"
            >
              Export PDF
            </button>

            <button
              onClick={() => window.print()}
              className="bg-gray-700 text-white px-6 py-3 rounded-lg"
            >
              Print Invoice
            </button>
          </div>
        </div>

        <InvoicePreview
          ref={invoiceRef}
          invoiceInfo={invoiceInfo}
          items={items}
          subtotal={subtotal}
          tax={tax}
          total={total}
        />
      </div>
    </div>
  );
}
