
import { useRef } from "react";
import {
  Waves,
  House,
  Flame,
  Trees,
  Mountain,
  Palmtree,
  Castle,
  Flower2,
  ChevronLeft,
  ChevronRight,
  SlidersHorizontal,
  TreePine,
  Sailboat,
  Sparkles
} from "lucide-react";

const iconMap = {
  "Amazing views": Mountain,
  Cabins: House,
  Beachfront: Waves,
  "Amazing pools": Waves,
  Countryside: Trees,
  Trending: Flame,
  Farms: Flower2,
  Design: House,
  Islands: Palmtree,
  "Tiny homes": House,
  "National parks": TreePine,
  Mansions: Castle,
  Lakefront: Sailboat,
  Treehouses: Trees,
  "OMG!": Sparkles
};

export default function CategoryBar({
  categories,
  selected,
  onSelect,
  onOpenFilters
}) {
  const scrollRef = useRef(null);

  const scroll = (direction) => {
    scrollRef.current?.scrollBy({
      left: direction * 350,
      behavior: "smooth"
    });
  };

  return (
    <section className="sticky top-[80px] z-30 bg-white px-5 md:px-10">
      <div className="flex items-center gap-3 border-b border-gray-200 py-5">

        {/* Left scroll arrow */}
        <button
          onClick={() => scroll(-1)}
          aria-label="Scroll categories left"
          className="hidden shrink-0 rounded-full border border-gray-300 p-2 transition hover:shadow-md md:block"
        >
          <ChevronLeft size={17} />
        </button>

        {/* Category list */}
        <div
          ref={scrollRef}
          className="no-scrollbar flex flex-1 items-center gap-8 overflow-x-auto"
        >
          {/* All stays button */}
          <button
            onClick={() => onSelect("All")}
            className={`flex min-w-fit flex-col items-center gap-2 border-b-2 pb-3 text-xs font-semibold transition ${
              selected === "All"
                ? "border-black text-black"
                : "border-transparent text-gray-500 hover:border-gray-300 hover:text-black"
            }`}
          >
            <House size={23} strokeWidth={1.6} />
            <span>All stays</span>
          </button>

          {categories.map((category) => {
            const Icon = iconMap[category.name] || House;
            const active = selected === category.name;

            return (
              <button
                key={category.name}
                onClick={() =>
                  onSelect(active ? "All" : category.name)
                }
                className={`flex min-w-fit flex-col items-center gap-2 border-b-2 pb-3 text-xs font-semibold transition ${
                  active
                    ? "border-black text-black"
                    : "border-transparent text-gray-500 hover:border-gray-300 hover:text-black"
                }`}
              >
                <Icon size={23} strokeWidth={1.6} />
                <span>{category.name}</span>
              </button>
            );
          })}
        </div>

        {/* Right scroll arrow */}
        <button
          onClick={() => scroll(1)}
          aria-label="Scroll categories right"
          className="hidden shrink-0 rounded-full border border-gray-300 p-2 transition hover:shadow-md md:block"
        >
          <ChevronRight size={17} />
        </button>

        {/* Filters button */}
        <button
          onClick={onOpenFilters}
          className="flex shrink-0 items-center gap-2 rounded-xl border border-gray-300 px-4 py-3 text-xs font-semibold transition hover:border-black hover:shadow-sm"
        >
          <SlidersHorizontal size={16} />
          Filters
        </button>

      </div>
    </section>
  );
}
