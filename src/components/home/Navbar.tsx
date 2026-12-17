"use client";

import Link from "next/link";
import React, { useState } from "react";
import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isScrolled, setIsScrolled] = useState(false);
  const [openOnPathname, setOpenOnPathname] = useState<string | null>(null);
  const isMobileMenuOpen = openOnPathname === pathname;

  const isHome = pathname === "/";

  React.useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on Escape key
  React.useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpenOnPathname(null);
      }
    };
    if (isMobileMenuOpen) {
      window.addEventListener("keydown", handleKeyDown);
    }
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isMobileMenuOpen]);

  const isTransparent = isHome && !isScrolled && !isMobileMenuOpen;

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setOpenOnPathname(null);
      router.push(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const navLinks = [
    { name: "All Ads", path: "/ads" },
    { name: "Lands", path: "/lands" },
    { name: "Properties", path: "/properties" },
    { name: "Rentals", path: "/rentals" },
    { name: "Commercial", path: "/commercial" },
    { name: "How it works", path: "/how-it-works" },
    { name: "About Us", path: "/about" },
    { name: "Safety", path: "/safety" },
    { name: "Contact", path: "/contact" },
  ];

  const handleMobileLinkClick = (path: string) => {
    if (pathname === path) {
      setOpenOnPathname(null);
      return;
    }
    // Close after Next.js Link click handling dispatches navigation so the
    // link element is not unmounted mid-tap on mobile browsers.
    setTimeout(() => setOpenOnPathname(null), 120);
  };

  return (
    <header className={`sticky top-0 z-50 w-full transition-all duration-300 ${
      isTransparent 
        ? "bg-transparent border-transparent" 
        : "bg-brand-900 border-b border-brand-800 shadow-sm"
    }`}>
      <div className="page-container relative z-50 flex h-20 items-center justify-between gap-4">
        {/* Left Section: Logo */}
        <div className="flex shrink-0 items-center">
          <Link href="/" className="flex items-center gap-3 group">
            <Image 
              src="/logo.JPG" 
              alt="LAKLAND REALITY" 
              width={48} 
              height={48} 
              className="rounded object-cover transition-transform group-hover:scale-105"
            />
            <span className="text-xl font-heading font-bold text-ivory-50 tracking-tight hidden xl:block whitespace-nowrap">
              LAKLAND REALITY
            </span>
          </Link>
        </div>

        {/* Center Section: Navigation */}
        <nav className="hidden lg:flex items-center justify-center gap-3.5 xl:gap-6 shrink-0" aria-label="Main Navigation">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.path}
              className={`text-xs xl:text-sm font-medium transition-colors whitespace-nowrap ${
                pathname === link.path ? "text-gold-400 font-semibold" : "text-ivory-50 hover:text-gold-300"
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        {/* Right Section: Actions */}
        <div className="flex shrink-0 items-center justify-end gap-3">
          <form onSubmit={handleSearch} className="hidden sm:flex relative w-52 xl:w-64">
            <input 
              type="text" 
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search properties..." 
              className={`w-full rounded-full border py-2.5 pl-4 pr-10 text-sm text-ivory-50 placeholder:text-ivory-50/70 focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all ${
                isTransparent ? "bg-black/20 border-white/20 backdrop-blur-md" : "bg-brand-800/50 border-brand-700"
              }`}
            />
            <button type="submit" aria-label="Search" className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-gold-500 text-brand-950 transition-colors hover:bg-gold-400">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            </button>
          </form>

          {/* Mobile Menu Button */}
          <button 
            type="button"
            aria-label={isMobileMenuOpen ? "Close mobile menu" : "Open mobile menu"}
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setOpenOnPathname((prev) => (prev === pathname ? null : pathname))}
            className="lg:hidden flex h-10 w-10 items-center justify-center rounded-lg text-ivory-50 hover:bg-brand-800 transition-colors focus:outline-none focus:ring-2 focus:ring-gold-400 touch-manipulation"
          >
            {isMobileMenuOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18" />
                <line x1="6" y1="6" x2="18" y2="18" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu Backdrop & Panel */}
      {isMobileMenuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setOpenOnPathname(null)}
            className="fixed inset-0 top-20 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
          />
          <div 
            id="mobile-nav-menu" 
            className="lg:hidden absolute left-0 right-0 top-full z-50 max-h-[calc(100dvh-5rem)] overflow-y-auto border-t border-brand-800/80 bg-brand-900 shadow-2xl"
          >
            <div className="page-container py-5 flex flex-col gap-4">
              {/* Mobile Search in menu for smaller screens */}
              <form onSubmit={handleSearch} className="sm:hidden relative w-full">
                <input 
                  type="text" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search properties..." 
                  className="w-full rounded-full border border-brand-700 bg-brand-800/80 py-2.5 pl-4 pr-10 text-sm text-ivory-50 placeholder:text-ivory-50/70 focus:outline-none focus:ring-1 focus:ring-gold-500 transition-all"
                />
                <button 
                  type="submit" 
                  aria-label="Search" 
                  className="absolute right-1.5 top-1.5 flex h-7 w-7 items-center justify-center rounded-full bg-gold-500 text-brand-950 transition-colors hover:bg-gold-400"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
                </button>
              </form>

              {/* Mobile Navigation Links */}
              <nav className="flex flex-col gap-1.5" aria-label="Mobile Navigation">
                {navLinks.map((link) => {
                  const isActive = pathname === link.path;
                  return (
                    <Link
                      key={link.name}
                      href={link.path}
                      onClick={() => handleMobileLinkClick(link.path)}
                      className={`flex w-full items-center justify-between rounded-lg px-4 py-3 text-base font-medium transition-colors touch-manipulation ${
                        isActive 
                          ? "bg-gold-500/15 text-gold-400 font-semibold" 
                          : "text-ivory-50 hover:bg-brand-800/70 hover:text-gold-300 active:bg-brand-800"
                      }`}
                    >
                      <span>{link.name}</span>
                      <svg 
                        xmlns="http://www.w3.org/2000/svg" 
                        width="18" 
                        height="18" 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="2" 
                        strokeLinecap="round" 
                        strokeLinejoin="round" 
                        className={isActive ? "text-gold-400" : "text-ivory-50/40"}
                      >
                        <path d="m9 18 6-6-6-6"/>
                      </svg>
                    </Link>
                  );
                })}
              </nav>
            </div>
          </div>
        </>
      )}
    </header>
  );
}
