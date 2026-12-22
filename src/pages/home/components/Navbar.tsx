import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";

const navLinks = [
  { to: "/", label: "Home" },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/commercial-drone-photography-el-paso", label: "Commercial Drone Photography" },
  { to: "/projects", label: "Portfolio" },
  { to: "/blog", label: "Blog" },
  { to: "/faq", label: "FAQ" },
  { to: "/contact", label: "Contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { pathname } = useLocation();

  const isHome = pathname === "/";
  const solid = scrolled || !isHome;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        solid
          ? "bg-white/95 backdrop-blur border-b border-black/5 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="px-6 md:px-12 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2 cursor-pointer">
          <img
            src="https://storage.helloreaddy.io/project_files/0091ad92-ad03-4743-8029-8d9c8dfc35e2/0bc25d3a-0e50-4e94-b563-34188f1d0633_compressed_729739284_18135983203526351_6672395165781622060_n.webp"
            alt="Drone Ops 4U logo"
            className="h-9 w-auto"
          />
        </Link>

        <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `text-[13px] xl:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                  solid
                    ? isActive
                      ? "text-crest-deep"
                      : "text-crest-deep/70 hover:text-crest-deep"
                    : isActive
                    ? "text-white"
                    : "text-white/85 hover:text-white"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <Link
            to="/contact"
            className="hidden md:inline-flex items-center gap-2 bg-crest-lime text-white text-sm font-semibold px-5 py-2.5 rounded-full hover:bg-crest-limeSoft hover:text-crest-deep transition-colors cursor-pointer whitespace-nowrap"
          >
            Book a Shoot
            <i className="ri-arrow-right-up-line"></i>
          </Link>
          <button
            onClick={() => setMenuOpen((v) => !v)}
            className={`lg:hidden w-10 h-10 flex items-center justify-center rounded-md cursor-pointer ${
              solid
                ? "text-crest-deep hover:bg-black/5"
                : "text-white hover:bg-white/10"
            }`}
            aria-label="Toggle menu"
          >
            <i
              className={`text-xl ${menuOpen ? "ri-close-line" : "ri-menu-line"}`}
            ></i>
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="lg:hidden mx-6 mt-3 rounded-xl bg-white border border-black/10 p-4 flex flex-col gap-1">
          {navLinks.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) =>
                `px-3 py-2.5 rounded-md text-sm font-medium cursor-pointer ${
                  isActive
                    ? "bg-crest-cream text-crest-deep"
                    : "text-crest-deep hover:bg-crest-cream"
                }`
              }
            >
              {l.label}
            </NavLink>
          ))}
          <Link
            to="/contact"
            onClick={() => setMenuOpen(false)}
            className="mt-2 inline-flex items-center justify-center gap-2 bg-crest-lime text-white text-sm font-semibold px-5 py-2.5 rounded-full cursor-pointer whitespace-nowrap"
          >
            Book a Shoot
          </Link>
        </div>
      )}
    </header>
  );
}