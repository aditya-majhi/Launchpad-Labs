import { useState } from "react";
import { Menu, X, ChevronRight } from "lucide-react";
import LogoName from "../../assets/LogoName.svg";

const NAV_LINKS = [
  { href: "#how-it-works", label: "How It Works" },
  { href: "#our-work", label: "Our Work" },
  { href: "#our-process", label: "Our Process" },
  { href: "#founder", label: "Founder" },
  { href: "#pricing", label: "Pricing" },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const toggleMenu = () => setOpen((prev) => !prev);
  const closeMenu = () => setOpen(false);

  return (
    <>
      {open && (
        <span
          className="fixed inset-0 z-40 bg-black/35 backdrop-blur-[1px] lg:hidden"
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}

      <header className="relative z-50 bg-transparent">
        <div className="mx-auto flex h-20 w-[min(96vw,1400px)] items-center gap-8 px-4 sm:px-6 lg:px-8">
          <img
            src={LogoName}
            alt="LaunchPad Labs"
            className="h-[46px] shrink-0"
          />

          <button
            type="button"
            onClick={toggleMenu}
            aria-label="Toggle navigation"
            aria-expanded={open}
            className="ml-auto inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#dbe3ff] bg-white text-[#1F1F1F] shadow-sm transition hover:-translate-y-px hover:shadow-md focus:outline-none focus:ring-2 focus:ring-[#1d6dff]/40 lg:hidden"
          >
            {open ? (
              <X className="h-5 w-5" strokeWidth={1.8} />
            ) : (
              <Menu className="h-5 w-5" strokeWidth={1.8} />
            )}
          </button>

          <div className="ml-auto hidden items-center gap-8 lg:flex">
            <nav className="hidden items-center gap-8 text-[15px] font-semibold text-[#1F1F1F] lg:flex">
              {NAV_LINKS.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  className="transition-colors hover:text-[#1d6dff]"
                >
                  {label}
                </a>
              ))}
            </nav>

            <button
              type="button"
              className="hidden cursor-pointer rounded-[31px] border-0 bg-linear-to-b from-[#003BB9] to-[#0F93FF] px-7 py-3 text-[15px] font-bold text-white transition-transform hover:-translate-y-0.5 lg:inline-flex"
            >
              Book A Call
            </button>
          </div>
        </div>

        <div
          className={`absolute inset-x-0 top-20 z-50 h-[calc(100vh-5rem)] origin-top bg-white px-4 pb-6 pt-5 shadow-[0_18px_45px_rgba(15,23,42,0.12)] transition-all duration-200 lg:hidden ${
            open
              ? "pointer-events-auto translate-y-0 opacity-100"
              : "pointer-events-none -translate-y-3 opacity-0"
          }`}
        >
          <div className="mx-auto flex w-full items-center flex-col gap-5">
            <nav className="flex flex-col gap-3 text-[15px] font-semibold text-[#1F1F1F]">
              {NAV_LINKS.map(({ href, label }) => (
                <a
                  key={href}
                  href={href}
                  onClick={closeMenu}
                  className="transition-colors hover:text-[#1d6dff] text-center"
                >
                  <span>{label}</span>
                </a>
              ))}
            </nav>

            <button
              type="button"
              onClick={closeMenu}
              className="flex w-full items-center justify-center rounded-[31px] border-0 bg-linear-to-b from-[#003BB9] to-[#0F93FF] px-6 py-3 text-[15px] font-bold text-white transition-transform hover:-translate-y-0.5"
            >
              Book A Call
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Navbar;
