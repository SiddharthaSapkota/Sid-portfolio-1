
import { useState, useEffect, useRef } from "react";
import { IoMenu, IoClose } from "react-icons/io5";

const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "achievements", label: "Achievements" },
  { id: "education", label: "Education" },
  { id: "contact", label: "Contact" },
];

function Navbar() {
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  // Track the active section
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 30);

      const isAtBottom =
        window.scrollY + window.innerHeight >=
        document.documentElement.scrollHeight - 5;

      if (isAtBottom && window.scrollY > 0) {
        setActiveSection("contact");
        return;
      }

      const currentSection = [...navItems]
        .reverse()
        .find(({ id }) => {
          const section = document.getElementById(id);

          return (
            section &&
            section.getBoundingClientRect().top <= 150
          );
        });

      setActiveSection(currentSection?.id || "home");
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    window.addEventListener("resize", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleScroll);
    };
  }, []);

  // Close mobile menu using Escape
  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () =>
      window.removeEventListener("keydown", handleKeyDown);
  }, [menuOpen]);

  // Close mobile menu when clicking outside
  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (
        menuOpen &&
        headerRef.current &&
        !headerRef.current.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    };

    document.addEventListener("pointerdown", handleOutsideClick);

    return () =>
      document.removeEventListener("pointerdown", handleOutsideClick);
  }, [menuOpen]);

  // Close mobile menu when switching to desktop
  useEffect(() => {
    const desktopMedia = window.matchMedia("(min-width: 1024px)");

    const handleResize = (event) => {
      if (event.matches) {
        setMenuOpen(false);
      }
    };

    desktopMedia.addEventListener("change", handleResize);

    return () =>
      desktopMedia.removeEventListener("change", handleResize);
  }, []);

  const focusStyles =
    "focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-400 rounded-sm";

  return (
    <header
      ref={headerRef}
      className={`fixed top-0 left-0 z-50 w-full transition-colors duration-300 ${
        scrolled || menuOpen
          ? "bg-[#0b1120]/95 backdrop-blur-xl border-b border-slate-800"
          : "bg-[#0b1120]/80 backdrop-blur-md"
      }`}
    >
      <nav
        aria-label="Main navigation"
        className="max-w-7xl mx-auto px-6 lg:px-8 xl:px-12 h-20 flex items-center justify-between gap-4"
      >
        {/* Logo */}
        <a
          href="#home"
          aria-label="Siddhartha Sapkota home"
          onClick={() => setMenuOpen(false)}
          className={`shrink-0 ${focusStyles}`}
        >
          <img
            src="/logo.png"
            alt="SiD"
            className="w-16 object-contain"
          />
        </a>

        {/* Desktop navigation */}
        <div className="hidden lg:flex items-center gap-4 xl:gap-6">

          {navItems.map(({ id, label }) => (
            <a
              key={id}
              href={`#${id}`}
              aria-current={
                activeSection === id ? "location" : undefined
              }
              className={`relative whitespace-nowrap text-sm font-medium transition-colors ${focusStyles} ${
                activeSection === id
                  ? "text-teal-400"
                  : "text-slate-300 hover:text-teal-400"
              }`}
            >
              {label}

              <span
                aria-hidden="true"
                className={`absolute -bottom-2 left-0 h-0.5 bg-teal-400 rounded-full transition-all duration-300 motion-reduce:transition-none ${
                  activeSection === id ? "w-full" : "w-0"
                }`}
              />
            </a>
          ))}

          <a
            href="mailto:siddharthasapkota03@gmail.com"
            className={`shrink-0 whitespace-nowrap border border-teal-400/50 text-teal-400 px-4 xl:px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-teal-400/10 transition ${focusStyles}`}
          >
            Let's Talk
          </a>

        </div>

        {/* Mobile menu button */}
        <button
          ref={menuButtonRef}
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls={menuOpen ? "mobile-menu" : undefined}
          onClick={() => setMenuOpen((previous) => !previous)}
          className={`lg:hidden w-11 h-11 flex items-center justify-center text-teal-400 text-3xl ${focusStyles}`}
        >
          {menuOpen ? <IoClose /> : <IoMenu />}
        </button>

      </nav>

      {/* Mobile navigation */}
      {menuOpen && (
        <nav
          id="mobile-menu"
          aria-label="Mobile navigation"
          className="lg:hidden bg-[#111827] border-t border-slate-800 px-6 py-4 max-h-[calc(100dvh-80px)] overflow-y-auto"
        >
          <div className="flex flex-col gap-1">

            {navItems.map(({ id, label }) => (
              <a
                key={id}
                href={`#${id}`}
                aria-current={
                  activeSection === id ? "location" : undefined
                }
                onClick={() => setMenuOpen(false)}
                className={`block px-4 py-3 rounded-lg text-sm font-medium transition-colors ${focusStyles} ${
                  activeSection === id
                    ? "text-teal-400 bg-teal-400/10"
                    : "text-slate-300 hover:text-teal-400 hover:bg-slate-800"
                }`}
              >
                {label}
              </a>
            ))}

            <a
              href="mailto:siddharthasapkota03@gmail.com"
              onClick={() => setMenuOpen(false)}
              className={`mt-3 border border-teal-400/50 text-teal-400 px-4 py-3 rounded-lg text-center text-sm font-medium hover:bg-teal-400/10 transition ${focusStyles}`}
            >
              Let's Talk
            </a>

          </div>
        </nav>
      )}
    </header>
  );
}

export default Navbar;
