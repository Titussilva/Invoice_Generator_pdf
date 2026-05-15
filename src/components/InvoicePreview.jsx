import React from "react";

const InvoicePreview = React.forwardRef(
  ({ invoiceInfo, items, subtotal, tax, total }, ref) => {
    return (
      <div
        ref={ref}
        className="bg-white p-8 rounded-2xl shadow-lg"
      >
        <div className="flex justify-between border-b pb-6">
          <div>
            <h1 className="text-3xl font-bold text-blue-700">
              {invoiceInfo.companyName}
            </h1>

            <p className="text-gray-600 mt-2">
              {invoiceInfo.companyAddress}
            </p>
          </div>

          <div className="text-right">
            <h2 className="text-2xl font-bold">
              INVOICE
            </h2>

            <p>#{invoiceInfo.invoiceNumber}</p>
            <p>{invoiceInfo.date}</p>
          </div>
        </div>

        <div className="mt-8">
          <h3 className="text-lg font-semibold">
            Bill To:
          </h3>

          <p className="font-bold mt-2">
            {invoiceInfo.clientName}
          </p>

          <p className="text-gray-600 whitespace-pre-line">
            {invoiceInfo.clientAddress}
          </p>
        </div>

        <table className="w-full border mt-8">
          <thead className="bg-blue-100">
            <tr>
              <th className="border p-3 text-left">
                Description
              </th>

              <th className="border p-3">
                Qty
              </th>

              <th className="border p-3">
                Rate
              </th>

              <th className="border p-3">
                Amount
              </th>
            </tr>
          </thead>

          <tbody>
            {items.map((item) => (
              <tr key={item.id}>
                <td className="border p-3">
                  {item.description}
                </td>

                <td className="border p-3 text-center">
                  {item.quantity}
                </td>

                <td className="border p-3 text-center">
                  ₹{item.rate}
                </td>

                <td className="border p-3 text-center">
                  ₹{(item.quantity * item.rate).toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>

        <div className="mt-8 flex justify-end">
          <div className="w-full md:w-1/2 space-y-3">
            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>₹{subtotal.toFixed(2)}</span>
            </div>

            <div className="flex justify-between">
              <span>
                Tax ({invoiceInfo.taxRate}%)
              </span>

              <span>₹{tax.toFixed(2)}</span>
            </div>

            <div className="flex justify-between border-t pt-3 text-xl font-bold">
              <span>Total</span>
              <span>₹{total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        <div className="mt-16 text-center text-gray-500">
          Thank you for your business!
        </div>
      </div>
    );
  }
);

export default InvoicePreview;
