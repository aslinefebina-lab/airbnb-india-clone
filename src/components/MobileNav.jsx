
import { Compass, Heart, UserRound } from "lucide-react";

export default function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-around border-t border-gray-200 bg-white px-5 py-3 md:hidden">
      <button className="flex flex-col items-center gap-1 text-[#ff385c]">
        <Compass size={22} />
        <span className="text-[10px]">Explore</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-gray-500">
        <Heart size={22} />
        <span className="text-[10px]">Wishlists</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-gray-500">
        <UserRound size={22} />
        <span className="text-[10px]">Log in</span>
      </button>
    </nav>
  );
}
