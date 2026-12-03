
import ListingCard from "./ListingCard";

export default function ListingGrid({ listings }) {
  if (!listings || listings.length === 0) {
    return (
      <div className="flex min-h-[300px] items-center justify-center">
        <p className="text-center text-base text-gray-500">
          No stays found in this category. Try another category.
        </p>
      </div>
    );
  }

  return (
    <div className="grid w-full grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {listings.map((listing) => (
        <ListingCard
          key={listing.id}
          listing={listing}
        />
      ))}
    </div>
  );
}
