
import { useState } from "react";
import { Heart, Star, ChevronLeft, ChevronRight } from "lucide-react";

export default function ListingCard({ listing }) {
  const [imageIndex, setImageIndex] = useState(0);
  const [liked, setLiked] = useState(false);

  const previous = (e) => {
    e.stopPropagation();
    setImageIndex((imageIndex - 1 + listing.images.length) % listing.images.length);
  };

  const next = (e) => {
    e.stopPropagation();
    setImageIndex((imageIndex + 1) % listing.images.length);
  };

  return (
    <article className="min-w-0">
      <div className="group relative aspect-square overflow-hidden rounded-xl bg-gray-100">
        <img
          src={listing.images[imageIndex]}
          alt={listing.location}
          className="h-full w-full object-cover transition duration-300 group-hover:scale-[1.02]"
          loading="lazy"
        />

        <span className="absolute left-3 top-3 rounded-full bg-white px-3 py-1.5 text-xs font-semibold shadow">
          Guest favourite
        </span>

        <button
          onClick={() => setLiked(!liked)}
          aria-label="Toggle wishlist"
          className="absolute right-3 top-3 rounded-full p-1 transition hover:scale-110">
          <Heart size={25}
            fill={liked ? "#ff385c" : "rgba(0,0,0,0.35)"}
            color="white"
            strokeWidth={2} />
        </button>

        {listing.images.length > 1 && (
          <>
            <button onClick={previous}
              className="absolute left-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-white p-2 shadow group-hover:block">
              <ChevronLeft size={17} />
            </button>
            <button onClick={next}
              className="absolute right-3 top-1/2 hidden -translate-y-1/2 rounded-full bg-white p-2 shadow group-hover:block">
              <ChevronRight size={17} />
            </button>
            <div className="absolute bottom-3 left-0 right-0 flex justify-center gap-1.5">
              {listing.images.map((_, i) => (
                <button key={i}
                  onClick={(e) => { e.stopPropagation(); setImageIndex(i); }}
                  className={`h-1.5 w-1.5 rounded-full ${
                    i === imageIndex ? "bg-white" : "bg-white/60"
                  }`} />
              ))}
            </div>
          </>
        )}
      </div>

      <div className="mt-3 space-y-1 text-sm">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold">{listing.location}</h3>
          <span className="flex shrink-0 items-center gap-1">
            <Star size={13} fill="black" />
            {listing.rating}
          </span>
        </div>
        <p className="text-gray-500">{listing.description}</p>
        <p className="text-gray-500">{listing.dates}</p>
        <p className="pt-1">
          <strong>₹{listing.price.toLocaleString("en-IN")}</strong>
          <span className="text-gray-600"> night</span>
        </p>
      </div>
    </article>
  );
}
