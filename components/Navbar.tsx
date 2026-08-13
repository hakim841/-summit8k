"use client";

import { useEffect, useState } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header
      className={`fixed left-0 right-0 top-0 z-50 transition-all duration-500 ${
        scrolled
          ? "border-b border-white/10 bg-black/70 backdrop-blur-2xl"
          : "bg-transparent"
      }`}
    >
      <nav className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* LOGO */}
        <a
          href="/"
          onClick={closeMenu}
          className="group relative z-50"
        >
          <span className="text-lg font-semibold tracking-[0.2em] text-white">
            SUMMIT<span className="text-white/40">8K</span>
          </span>
        </a>

        {/* DESKTOP NAV */}
        <div className="hidden items-center gap-10 md:flex">
          <a
            href="/#peaks"
            className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 transition hover:text-white"
          >
            14 Peaks
          </a>

          <a
            href="/#about"
            className="text-xs font-medium uppercase tracking-[0.2em] text-white/60 transition hover:text-white"
          >
            About
          </a>

          <a
            href="/#peaks"
            className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium uppercase tracking-[0.15em] text-white transition duration-300 hover:bg-white hover:text-black"
          >
            Explore
          </a>
        </div>

        {/* MOBILE BUTTON */}
        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
          className="relative z-50 flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-black/20 backdrop-blur-md md:hidden"
        >
          <div className="flex w-5 flex-col gap-1.5">
            <span
              className={`block h-px w-full bg-white transition-all duration-300 ${
                menuOpen ? "translate-y-[4px] rotate-45" : ""
              }`}
            />

            <span
              className={`block h-px w-full bg-white transition-all duration-300 ${
                menuOpen ? "-translate-y-[4px] -rotate-45" : ""
              }`}
            />
          </div>
        </button>
      </nav>

      {/* MOBILE MENU */}
      <div
        className={`absolute left-0 right-0 top-0 -z-10 overflow-hidden bg-black/95 backdrop-blur-2xl transition-all duration-500 md:hidden ${
          menuOpen
            ? "pointer-events-auto h-screen opacity-100"
            : "pointer-events-none h-0 opacity-0"
        }`}
      >
        <div className="flex h-full flex-col justify-center px-8">
          <p className="mb-8 text-[10px] uppercase tracking-[0.35em] text-white/30">
            Explore Summit8K
          </p>

          <div className="flex flex-col">
            <a
              href="/"
              onClick={closeMenu}
              className="border-b border-white/10 py-6 text-4xl font-medium tracking-tight text-white transition hover:text-white/60"
            >
              Home
            </a>

            <a
              href="/#peaks"
              onClick={closeMenu}
              className="border-b border-white/10 py-6 text-4xl font-medium tracking-tight text-white transition hover:text-white/60"
            >
              14 Peaks
            </a>

            <a
              href="/#about"
              onClick={closeMenu}
              className="border-b border-white/10 py-6 text-4xl font-medium tracking-tight text-white transition hover:text-white/60"
            >
              About
            </a>
          </div>

          <p className="mt-10 text-xs leading-6 text-white/30">
            The fourteen highest mountains on Earth.
          </p>
        </div>
      </div>
    </header>
  );
}