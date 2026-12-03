
import { footerLinks } from "../data/footerLinks";
import { Globe } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 bg-[#f7f7f7] px-6 pb-8 pt-10 md:px-12">
      <div className="grid gap-8 border-b border-gray-300 pb-10 sm:grid-cols-2 md:grid-cols-3">
        {footerLinks.map((group) => (
          <div key={group.title}>
            <h3 className="mb-4 text-sm font-bold">{group.title}</h3>
            <ul className="space-y-4">
              {group.links.map((link) => (
                <li key={link}>
                  <a href="#" className="text-sm hover:underline">{link}</a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="flex flex-col justify-between gap-5 pt-7 text-sm md:flex-row md:items-center">
        <div className="flex flex-wrap gap-3 text-gray-700">
          <span>© 2026 Airbnb, Inc.</span>
          <a href="#" className="hover:underline">Privacy</a>
          <a href="#" className="hover:underline">Terms</a>
          <a href="#" className="hover:underline">Sitemap</a>
        </div>

        <div className="flex flex-wrap gap-6 font-semibold">
          <button className="flex items-center gap-2"><Globe size={16} /> English (IN)</button>
          <button>₹ INR</button>
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-gray-500">
        This is a practice project created for educational purposes only. Not affiliated with Airbnb.
      </p>
    </footer>
  );
}
