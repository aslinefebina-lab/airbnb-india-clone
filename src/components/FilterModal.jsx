
export default function FilterModal({ onClose, maxPrice, setMaxPrice, onApply }) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-2xl bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b p-5">
          <button onClick={onClose} className="text-xl" aria-label="Close filters">
            ×
          </button>
          <h2 className="font-bold">Filters</h2>
          <span className="w-5" />
        </div>

        <div className="space-y-6 p-6">
          <div>
            <h3 className="mb-2 text-lg font-semibold">Price range</h3>
            <p className="mb-5 text-sm text-gray-500">
              Maximum price per night
            </p>
            <input
              type="range"
              min="3000"
              max="15000"
              step="500"
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-black"
            />
            <div className="mt-3 flex justify-between text-sm">
              <span>₹3,000</span>
              <strong>Up to ₹{maxPrice.toLocaleString("en-IN")}</strong>
              <span>₹15,000+</span>
            </div>
          </div>

          <div className="border-t pt-5">
            <h3 className="font-semibold">Stay options</h3>
            <p className="mt-2 text-sm text-gray-500">
              Browse all available stays, then narrow them by price.
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between border-t p-5">
          <button
            onClick={() => setMaxPrice(15000)}
            className="text-sm font-semibold underline"
          >
            Clear all
          </button>
          <button
            onClick={onApply}
            className="rounded-lg bg-black px-6 py-3 text-sm font-semibold text-white hover:bg-gray-800"
          >
            Show stays
          </button>
        </div>
      </div>
    </div>
  );
}
