import { useState, useEffect, useRef } from "react";
import { Menu, X } from "lucide-react";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const lastScrollY = useRef(0);

  const navLinks = [
    { name: "Home", id: "home" },
    { name: "Portfolio", id: "portfolio" },
    { name: "About", id: "about" },
    { name: "Services", id: "services" },
    { name: "Contact", id: "contact" },
  ];

  const handleScrollTo = (id) => {
    const section = document.getElementById(id);
    if (section) {
      section.scrollIntoView({ behavior: "smooth" });
      setOpen(false);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (currentScrollY - lastScrollY.current > 5) {
        // scrolling down
        setHidden(true);
      } else if (lastScrollY.current - currentScrollY > 5) {
        // scrolling up
        setHidden(false);
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-transform duration-500 ease-in-out ${
        hidden ? "-translate-y-full pointer-events-none" : "translate-y-0"
      }`}
    >
      <div className="flex justify-center px-4 py-4 md:px-8">
        <div className="bg-white/30 backdrop-blur-2xl border border-white/20 px-8 py-3 md:px-16 md:py-4 rounded-full shadow-sm flex justify-between items-center w-full max-w-5xl">
          {/* Logo */}
          <div
            className="text-2xl md:text-3xl font-bold tracking-wider select-none cursor-pointer relative overflow-hidden group"
            onClick={() => handleScrollTo("home")}
          >
            <span className="bg-gradient-to-r from-black via-gray-700 to-black bg-[length:200%_100%] bg-left-0 group-hover:bg-right-0 text-transparent bg-clip-text transition-all duration-1000">
              Rosé
            </span>
          </div>

          {/* Desktop Links */}
          <ul className="hidden md:flex space-x-10 font-medium text-black">
            {navLinks.map((link) => (
              <li
                key={link.id}
                className="relative cursor-pointer group hover:text-gray-700 transition-colors"
                onClick={() => handleScrollTo(link.id)}
              >
                {link.name}
                <span className="absolute left-0 -bottom-1 w-0 h-0.5 bg-black transition-all duration-300 group-hover:w-full"></span>
              </li>
            ))}
          </ul>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <button onClick={() => setOpen(!open)} className="text-black">
              {open ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>

          {/* Mobile Dropdown */}
          {open && (
            <ul className="absolute top-full left-1/2 transform -translate-x-1/2 mt-4 bg-white/20 backdrop-blur-2xl border border-white/20 shadow-sm flex flex-col space-y-4 py-6 px-8 rounded-3xl w-11/12 max-w-sm">
              {navLinks.map((link) => (
                <li
                  key={link.id}
                  className="hover:text-gray-700 transition-colors font-semibold cursor-pointer text-center"
                  onClick={() => handleScrollTo(link.id)}
                >
                  {link.name}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </nav>
  );
}
