
import { useEffect, useRef, useState } from "react";
import {
  Search, Globe, Menu, UserRound, Plus, Minus,
  Home, Gift, CircleHelp, X
} from "lucide-react";

export default function Header({ onModeChange, onSearch }) {
  const [activeTab, setActiveTab] = useState("Stays");
  const [destination, setDestination] = useState("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guestsOpen, setGuestsOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [modal, setModal] = useState("");
  const [guests, setGuests] = useState({
    Adults: 1,
    Children: 0,
    Infants: 0,
    Pets: 0
  });

  const guestRef = useRef(null);
  const profileRef = useRef(null);

  useEffect(() => {
    function handleOutsideClick(event) {
      if (guestRef.current && !guestRef.current.contains(event.target)) {
        setGuestsOpen(false);
      }

      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setProfileOpen(false);
      }
    }

    document.addEventListener("mousedown", handleOutsideClick);

    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

  const changeTab = (tab) => {
    setActiveTab(tab);
    setGuestsOpen(false);
    setProfileOpen(false);
    onModeChange?.(tab);
  };

  const updateGuests = (type, amount) => {
    setGuests((previous) => ({
      ...previous,
      [type]: Math.max(
        type === "Adults" ? 1 : 0,
        previous[type] + amount
      )
    }));
  };

  const totalGuests = guests.Adults + guests.Children;

  const handleSearch = () => {
    if (checkIn && checkOut && checkOut <= checkIn) {
      alert("Check-out date must be after check-in date.");
      return;
    }

    onSearch?.({
      destination: destination.trim(),
      checkIn,
      checkOut,
      guests
    });

    setGuestsOpen(false);
  };

  const closeModal = () => setModal("");

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-gray-200 bg-white">
        <div className="flex h-20 items-center justify-between gap-5 px-5 md:px-10">
          <button
            onClick={() => changeTab("Stays")}
            className="flex shrink-0 items-center gap-1 text-rose-500"
          >
            <Home size={30} strokeWidth={2.5} />
            <span className="hidden text-xl font-bold tracking-tight lg:block">
              airbnb
            </span>
          </button>

          <div className="hidden items-center gap-8 md:flex">
            <button
              onClick={() => changeTab("Stays")}
              className={`border-b-2 py-7 text-sm ${
                activeTab === "Stays"
                  ? "border-black font-semibold"
                  : "border-transparent text-gray-500 hover:text-black"
              }`}
            >
              Stays
            </button>

            <button
              onClick={() => changeTab("Experiences")}
              className={`border-b-2 py-7 text-sm ${
                activeTab === "Experiences"
                  ? "border-black font-semibold"
                  : "border-transparent text-gray-500 hover:text-black"
              }`}
            >
              Experiences
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setModal("home")}
              className="hidden rounded-full px-4 py-3 text-sm font-semibold hover:bg-gray-100 lg:block"
            >
              Airbnb your home
            </button>

            <button
              onClick={() => setModal("language")}
              aria-label="Choose language and currency"
              className="rounded-full p-3 hover:bg-gray-100"
            >
              <Globe size={19} />
            </button>

            <div className="relative" ref={profileRef}>
              <button
                onClick={() => setProfileOpen(!profileOpen)}
                aria-label="Open profile menu"
                className="flex items-center gap-3 rounded-full border border-gray-300 p-2 pl-3 transition hover:shadow-md"
              >
                <Menu size={18} />
                <UserRound size={25} className="text-gray-500" />
              </button>

              {profileOpen && (
                <div className="absolute right-0 top-14 z-50 w-60 overflow-hidden rounded-xl border border-gray-200 bg-white py-2 shadow-xl">
                  <button
                    onClick={() => {
                      setModal("signup");
                      setProfileOpen(false);
                    }}
                    className="w-full px-4 py-3 text-left text-sm font-semibold hover:bg-gray-100"
                  >
                    Sign up
                  </button>

                  <button
                    onClick={() => {
                      setModal("login");
                      setProfileOpen(false);
                    }}
                    className="w-full px-4 py-3 text-left text-sm hover:bg-gray-100"
                  >
                    Log in
                  </button>

                  <div className="my-2 border-t" />

                  <button
                    onClick={() => {
                      setModal("gift");
                      setProfileOpen(false);
                    }}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm hover:bg-gray-100"
                  >
                    <Gift size={17} /> Gift cards
                  </button>

                  <button
                    onClick={() => {
                      setModal("help");
                      setProfileOpen(false);
                    }}
                    className="flex w-full items-center gap-3 px-4 py-3 text-left text-sm hover:bg-gray-100"
                  >
                    <CircleHelp size={17} /> Help Centre
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {activeTab === "Stays" && (
          <div className="hidden justify-center px-5 pb-5 md:flex">
            <div className="flex w-full max-w-4xl items-center rounded-full border border-gray-300 bg-white shadow-sm transition hover:shadow-md">
              <div className="min-w-0 flex-1 px-6 py-3">
                <label className="block text-xs font-bold">Where</label>
                <input
                  value={destination}
                  onChange={(e) => setDestination(e.target.value)}
                  placeholder="Search destinations"
                  className="w-full border-0 bg-transparent text-sm outline-none placeholder:text-gray-400"
                />
              </div>

              <div className="h-9 border-l" />

              <div className="min-w-0 flex-1 px-5 py-3">
                <label className="block text-xs font-bold">Check in</label>
                <input
                  type="date"
                  value={checkIn}
                  onChange={(e) => setCheckIn(e.target.value)}
                  className="w-full border-0 bg-transparent text-sm outline-none"
                />
              </div>

              <div className="h-9 border-l" />

              <div className="min-w-0 flex-1 px-5 py-3">
                <label className="block text-xs font-bold">Check out</label>
                <input
                  type="date"
                  min={checkIn || undefined}
                  value={checkOut}
                  onChange={(e) => setCheckOut(e.target.value)}
                  className="w-full border-0 bg-transparent text-sm outline-none"
                />
              </div>

              <div className="h-9 border-l" />

              <div className="relative flex flex-1 items-center gap-2 px-5 py-2" ref={guestRef}>
                <button
                  onClick={() => setGuestsOpen(!guestsOpen)}
                  className="min-w-0 flex-1 text-left"
                >
                  <span className="block text-xs font-bold">Who</span>
                  <span className="block truncate text-sm text-gray-500">
                    {totalGuests} guests
                    {guests.Infants > 0 ? `, ${guests.Infants} infants` : ""}
                    {guests.Pets > 0 ? `, ${guests.Pets} pets` : ""}
                  </span>
                </button>

                <button
                  onClick={handleSearch}
                  aria-label="Search stays"
                  className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-rose-500 text-white transition hover:bg-rose-600"
                >
                  <Search size={21} />
                </button>

                {guestsOpen && (
                  <div className="absolute right-0 top-16 z-50 w-80 rounded-2xl border border-gray-200 bg-white p-5 shadow-xl">
                    {Object.keys(guests).map((type) => (
                      <div
                        key={type}
                        className="flex items-center justify-between border-b py-4 last:border-0"
                      >
                        <span className="text-sm font-semibold">{type}</span>

                        <div className="flex items-center gap-4">
                          <button
                            onClick={() => updateGuests(type, -1)}
                            disabled={guests[type] <= (type === "Adults" ? 1 : 0)}
                            className="rounded-full border p-2 disabled:opacity-30"
                          >
                            <Minus size={14} />
                          </button>

                          <span className="w-4 text-center text-sm">
                            {guests[type]}
                          </span>

                          <button
                            onClick={() => updateGuests(type, 1)}
                            className="rounded-full border p-2"
                          >
                            <Plus size={14} />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        <div className="px-5 pb-4 md:hidden">
          <div className="flex items-center gap-3 rounded-full border border-gray-300 px-4 py-3 shadow-sm">
            <Search size={20} />
            <input
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") handleSearch();
              }}
              placeholder="Where to?"
              className="min-w-0 flex-1 bg-transparent text-sm outline-none"
            />
            <button
              onClick={handleSearch}
              className="rounded-full bg-rose-500 p-2 text-white"
              aria-label="Search"
            >
              <Search size={17} />
            </button>
          </div>
        </div>
      </header>

      {modal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/40 p-4"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) closeModal();
          }}
        >
          <div className="relative w-full max-w-md rounded-2xl bg-white p-7 shadow-xl">
            <button
              onClick={closeModal}
              className="absolute right-4 top-4 rounded-full p-2 hover:bg-gray-100"
              aria-label="Close dialog"
            >
              <X size={19} />
            </button>

            <h2 className="mb-5 text-xl font-bold">
              {modal === "login" && "Welcome back"}
              {modal === "signup" && "Create an account"}
              {modal === "gift" && "Airbnb gift cards"}
              {modal === "help" && "Help Centre"}
              {modal === "home" && "Airbnb your home"}
              {modal === "language" && "Language and currency"}
            </h2>

            {(modal === "login" || modal === "signup") && (
              <>
                <p className="mb-4 text-sm text-gray-500">
                  This is a frontend demonstration. Authentication is not connected.
                </p>
                <input
                  type="email"
                  placeholder="Email address"
                  className="w-full rounded-lg border p-3 text-sm outline-none focus:border-black"
                />
                <button
                  onClick={closeModal}
                  className="mt-4 w-full rounded-lg bg-rose-500 p-3 font-semibold text-white hover:bg-rose-600"
                >
                  Continue
                </button>
              </>
            )}

            {modal === "gift" && (
              <p className="text-sm text-gray-600">
                Discover stays and experiences with Airbnb gift cards.
              </p>
            )}

            {modal === "help" && (
              <p className="text-sm text-gray-600">
                This demonstration Help Centre is not connected to Airbnb support.
              </p>
            )}

            {modal === "home" && (
              <p className="text-sm text-gray-600">
                Share your space and welcome guests. Hosting is shown here as a demo feature.
              </p>
            )}

            {modal === "language" && (
              <p className="text-sm text-gray-600">
                Language: English (India)<br />
                Currency: INR (₹)
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
}
