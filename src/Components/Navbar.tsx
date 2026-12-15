
import { useEffect, useState } from "react";
import { HiOutlineMenuAlt3, HiX } from "react-icons/hi";

const navLinks = [
  { name: "Home", href: "#home" },
  { name: "Menu", href: "#menu" },
  { name: "About", href: "#about" },
  { name: "Gallery", href: "#gallery" },
  { name: "Contact", href: "#contact" },
];

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const scrollPosition = window.scrollY + 150;
      let currentSection = "#home";

      navLinks.forEach((link) => {
        const section = document.querySelector(link.href);

        if (section) {
          const sectionTop =
            section.getBoundingClientRect().top + window.scrollY;

          if (scrollPosition >= sectionTop) {
            currentSection = link.href;
          }
        }
      });

      setActiveLink(currentSection);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) {
        setIsOpen(false);
      }
    };

    window.addEventListener("resize", handleResize);

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <header
      className={`fixed left-0 top-0 z-50 w-full transition-all duration-500 ${
        isScrolled
          ? " bg-[#0a0f13] bg-[radial-gradient(ellipse_at_top_left,rgba(184,134,11,0.18),transparent_45%)] shadow-lg backdrop-blur-md"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-4 sm:px-6 md:px-10 lg:px-16 lg:py-5">

        {/* Logo */}
        <a href="#home" className="flex shrink-0 flex-col">
          <span className="text-xl font-semibold tracking-[0.13em] text-[#D6AD45] sm:text-2xl md:text-3xl">
            MÉLORA.
          </span>

          <span className="mt-0.5 text-[8px] font-semibold tracking-[0.2em] text-[#D6AD45]/70 sm:text-[9px] sm:tracking-[0.28em]">
            RESTAURANT & CAFÉ
          </span>
        </a>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-1 rounded-full border border-white/15  bg-[#0a0f13] bg-[radial-gradient(ellipse_at_top_left,rgba(184,134,11,0.18),transparent_45%)] p-1 shadow-lg backdrop-blur-md lg:flex">
          {navLinks.map((link) => {
            const isActive = activeLink === link.href;

            return (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setActiveLink(link.href)}
                className={`rounded-full border px-5 py-3 text-[10px] font-bold tracking-[0.16em] transition-all duration-300 ${
                  isActive
                    ? "border-[#D6AD45] bg-[#D6AD45] text-[#111111] shadow-[0_0_0_3px_rgba(214,173,69,0.25)]"
                    : "border-transparent text-white/80 hover:bg-white/10 hover:text-[#D6AD45]"
                }`}
              >
                {link.name.toUpperCase()}
              </a>
            );
          })}
        </div>

        {/* Desktop Booking */}
        <a
          href="#contact"
          className="hidden rounded-full bg-[#D6AD45] px-7 py-4 text-[11px] font-bold tracking-[0.18em] text-[#111111] shadow-md transition-all duration-300 hover:bg-[#f8b817] lg:inline-flex"
        >
          BOOK A TABLE
        </a>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/20 bg-white/5 text-2xl text-[#D6AD45] transition-all duration-300 hover:bg-[#D6AD45] hover:text-black lg:hidden"
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={isOpen}
        >
          {isOpen ? <HiX /> : <HiOutlineMenuAlt3 />}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`grid overflow-hidden bg-[#111111]/95 backdrop-blur-xl transition-[grid-template-rows,opacity] duration-300 ease-in-out lg:hidden ${
          isOpen
            ? "grid-rows-[1fr] border-t border-white/10 opacity-100"
            : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="min-h-0 overflow-hidden">
          <div className="mx-auto flex max-w-[1440px] flex-col gap-1 px-4 py-4 sm:px-6">
            {navLinks.map((link) => {
              const isActive = activeLink === link.href;

              return (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => {
                    setActiveLink(link.href);
                    setIsOpen(false);
                  }}
                  className={`flex items-center rounded-lg px-5 py-3.5 text-sm font-semibold tracking-wide transition-all duration-300 ${
                    isActive
                      ? "bg-[#D6AD45] text-[#111111] shadow-md"
                      : "text-white/90 hover:bg-white/10 hover:text-[#D6AD45]"
                  }`}
                >
                  {link.name}
                </a>
              );
            })}

            <a
              href="#contact"
              onClick={() => setIsOpen(false)}
              className="mt-2 rounded-full bg-[#D6AD45] px-5 py-3.5 text-center text-xs font-bold tracking-[0.15em] text-[#111111] transition-all duration-300 hover:bg-[#f8b817]"
            >
              BOOK A TABLE
            </a>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
