export default function InvoiceItems({
  items,
  addItem,
  updateItem,
  deleteItem,
}) {
  return (
    <div className="mt-8">
      <h2 className="text-xl font-semibold mb-4">
        Invoice Items
      </h2>

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-1 md:grid-cols-5 gap-3"
          >
            <input
              type="text"
              placeholder="Description"
              value={item.description}
              onChange={(e) =>
                updateItem(
                  item.id,
                  "description",
                  e.target.value
                )
              }
              className="border p-2 rounded-lg"
            />

            <input
              type="number"
              placeholder="Qty"
              value={item.quantity}
              onChange={(e) =>
                updateItem(
                  item.id,
                  "quantity",
                  Number(e.target.value)
                )
              }
              className="border p-2 rounded-lg"
            />

            <input
              type="number"
              placeholder="Rate"
              value={item.rate}
              onChange={(e) =>
                updateItem(
                  item.id,
                  "rate",
                  Number(e.target.value)
                )
              }
              className="border p-2 rounded-lg"
            />

            <div className="border p-2 rounded-lg bg-gray-100 flex items-center justify-center">
              ₹{(item.quantity * item.rate).toFixed(2)}
            </div>

            <button
              onClick={() => deleteItem(item.id)}
              className="bg-red-500 text-white rounded-lg px-4 py-2"
            >
              Delete
            </button>
          </div>
        ))}
      </div>

      <button
        onClick={addItem}
        className="mt-4 bg-green-600 text-white px-5 py-2 rounded-lg"
      >
        Add Item
      </button>
    </div>
  );
}
