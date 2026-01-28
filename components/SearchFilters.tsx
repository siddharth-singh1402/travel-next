"use client";

interface SearchFiltersProps {
  searchQuery: string;
  setSearchQuery: (val: string) => void;
  maxPrice: number;
  setMaxPrice: (val: number) => void;
}

/**
 * SearchFilters
 * ----------------
 * Stateless (presentational) component.
 * Receives current filter values and updater functions from parent (Home).
 * Does NOT own any state.
 */
export default function SearchFilters({
  searchQuery,
  setSearchQuery,
  maxPrice,
  setMaxPrice,
}: SearchFiltersProps) {
  return (
    <div className="bg-white border rounded-full shadow-sm hover:shadow-md transition p-2 flex flex-col md:flex-row items-center gap-4 px-6 max-w-4xl mx-auto mb-8">

      {/* Search Input */}
      <div className="flex flex-col w-full md:w-1/2 border-r border-gray-200 pr-4">
        <label className="text-xs font-bold ml-1">Where</label>
        <input
          type="text"
          placeholder="Search destinations..."
          className="text-sm bg-transparent outline-none"
          value={searchQuery}                 // Controlled value
          onChange={(e) => setSearchQuery(e.target.value)} // Update parent state
        />
      </div>

      {/* Max Price Filter */}
      <div className="flex flex-col w-full md:w-1/2 pl-2">
        <label className="text-xs font-bold ml-1">
          Max Price: ${maxPrice}
        </label>
        <input
          type="range"
          min={0}
          max={1000}
          step={50}
          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-rose-500"
          value={maxPrice}                    // Controlled value
          onChange={(e) => setMaxPrice(Number(e.target.value))} // Update parent state
        />
      </div>

      {/* Search Icon (visual only) */}
      <div className="bg-rose-500 p-3 rounded-full text-white hidden md:block">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          fill="none"
          viewBox="0 0 24 24"
          strokeWidth={3}
          stroke="currentColor"
          className="w-4 h-4"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
          />
        </svg>
      </div>
    </div>
  );
}
