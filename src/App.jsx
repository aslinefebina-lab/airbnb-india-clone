
import { useState } from "react";
import Header from "./components/Header";
import CategoryBar from "./components/CategoryBar";
import ListingGrid from "./components/ListingGrid";
import Footer from "./components/Footer";
import MobileNav from "./components/MobileNav";
import FilterModal from "./components/FilterModal";
import { listings } from "./data/listings";
import { categories } from "./data/categories";

export default function App() {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [maxPrice, setMaxPrice] = useState(15000);
  const [mode, setMode] = useState("Stays");

  const [searchFilters, setSearchFilters] = useState({
    destination: "",
    checkIn: "",
    checkOut: "",
    guests: {
      Adults: 1,
      Children: 0,
      Infants: 0,
      Pets: 0
    }
  });

  const normalize = (value) =>
    String(value || "").trim().toLowerCase();

  const changeMode = (newMode) => {
    setMode(newMode);
    setSelectedCategory("All");
  };

  const filteredListings = listings.filter((item) => {
    const matchesCategory =
      selectedCategory === "All" ||
      normalize(item.category) === normalize(selectedCategory);

    const matchesPrice = Number(item.price) <= maxPrice;

    const matchesDestination =
      !searchFilters.destination ||
      normalize(item.location).includes(
        normalize(searchFilters.destination)
      );

    return matchesCategory && matchesPrice && matchesDestination;
  });

  const handleSearch = (filters) => {
    setSearchFilters(filters);
    setMode("Stays");
    setSelectedCategory("All");
  };

  const clearSearch = () => {
    setSearchFilters({
      destination: "",
      checkIn: "",
      checkOut: "",
      guests: {
        Adults: 1,
        Children: 0,
        Infants: 0,
        Pets: 0
      }
    });

    setSelectedCategory("All");
    setMaxPrice(15000);
  };

  return (
    <div className="min-h-screen bg-white text-[#222222]">
      <Header
        onModeChange={changeMode}
        onSearch={handleSearch}
      />

      {mode === "Stays" ? (
        <>
          <CategoryBar
            categories={categories}
            selected={selectedCategory}
            onSelect={setSelectedCategory}
            onOpenFilters={() => setFiltersOpen(true)}
          />

          <main className="mx-auto max-w-[1800px] px-5 pb-24 pt-6 md:px-10 md:pb-8">
            {(searchFilters.destination ||
              selectedCategory !== "All") && (
              <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
                <p className="text-sm text-gray-600">
                  {searchFilters.destination && (
                    <>
                      Results for{" "}
                      <strong>{searchFilters.destination}</strong>
                    </>
                  )}

                  {searchFilters.destination &&
                    selectedCategory !== "All" &&
                    " · "}

                  {selectedCategory !== "All" && (
                    <>
                      Category: <strong>{selectedCategory}</strong>
                    </>
                  )}
                </p>

                <button
                  onClick={clearSearch}
                  className="text-sm font-semibold underline"
                >
                  Clear filters
                </button>
              </div>
            )}

            <ListingGrid listings={filteredListings} />

            {filteredListings.length === 0 && (
              <div className="mt-5 text-center">
                <button
                  onClick={clearSearch}
                  className="rounded-lg bg-black px-5 py-3 text-sm font-semibold text-white"
                >
                  View all stays
                </button>
              </div>
            )}
          </main>

          {filtersOpen && (
            <FilterModal
              onClose={() => setFiltersOpen(false)}
              maxPrice={maxPrice}
              setMaxPrice={setMaxPrice}
              onApply={() => setFiltersOpen(false)}
            />
          )}
        </>
      ) : (
        <main className="mx-auto max-w-[1800px] px-5 py-10 md:px-10">
          <div className="mb-8">
            <h1 className="text-3xl font-semibold">
              Find your next experience
            </h1>
            <p className="mt-2 text-gray-500">
              Discover memorable activities and local experiences.
            </p>
          </div>

          <ListingGrid listings={listings.slice(0, 8)} />

          <p className="mt-6 text-center text-xs text-gray-400">
            Sample content for this frontend demonstration.
          </p>
        </main>
      )}

      <Footer />
      <MobileNav />
    </div>
  );
}
