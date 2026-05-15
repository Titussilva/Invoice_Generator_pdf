export default function InvoiceForm({
  invoiceInfo,
  handleChange,
}) {
  return (
    <div className="grid gap-4">
      <input
        type="text"
        name="companyName"
        placeholder="Company Name"
        value={invoiceInfo.companyName}
        onChange={handleChange}
        className="border p-3 rounded-lg"
      />

      <textarea
        name="companyAddress"
        placeholder="Company Address"
        value={invoiceInfo.companyAddress}
        onChange={handleChange}
        className="border p-3 rounded-lg"
      />

      <input
        type="text"
        name="clientName"
        placeholder="Client Name"
        value={invoiceInfo.clientName}
        onChange={handleChange}
        className="border p-3 rounded-lg"
      />

      <textarea
        name="clientAddress"
        placeholder="Client Address"
        value={invoiceInfo.clientAddress}
        onChange={handleChange}
        className="border p-3 rounded-lg"
      />

      <div className="grid grid-cols-2 gap-4">
        <input
          type="text"
          name="invoiceNumber"
          placeholder="Invoice Number"
          value={invoiceInfo.invoiceNumber}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />

        <input
          type="date"
          name="date"
          value={invoiceInfo.date}
          onChange={handleChange}
          className="border p-3 rounded-lg"
        />
      </div>

      <input
        type="number"
        name="taxRate"
        placeholder="Tax Rate"
        value={invoiceInfo.taxRate}
        onChange={handleChange}
        className="border p-3 rounded-lg"
      />
    </div>
  );
}
