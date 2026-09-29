import React, { useState } from "react";

interface NavItem {
  name: string;
  href: string;
}

export default function Header(): React.JSX.Element {
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);

  // Clean, necessary navigation links with anchor targets matching section IDs
  const navItems: NavItem[] = [
    { name: "Home", href: "#home" },
    { name: "About Us", href: "#about" },
    { name: "Operations", href: "#operations" },
    { name: "ESG", href: "#esg" },
    { name: "Investor Relations", href: "#investors" },
    { name: "News", href: "#news" },
    { name: "Contact", href: "#contact" },
  ];

  const handleScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    e.preventDefault();
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-[#121417]/95 backdrop-blur-md border-b border-[#2A2E35] overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Brand Logo & Name */}
        <a
          href="#home"
          onClick={(e) => handleScroll(e, "#home")}
          className="flex items-center space-x-3 group"
        >
          <img
            src="logo.jpg"
            alt="Dafi Gems Mining Limited Logo"
            className="w-10 h-10 sm:w-12 sm:h-12 object-contain"
          />
          <div className="flex flex-col">
            <span className="text-white font-extrabold tracking-wider text-sm sm:text-base leading-none">
              DAFI GEMS
            </span>
            <span className="text-[#C5A059] font-bold tracking-widest text-[10px] sm:text-xs uppercase mt-1">
              MINING LIMITED
            </span>
          </div>
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleScroll(e, item.href)}
              className="text-gray-300 hover:text-[#C5A059] text-xs xl:text-sm font-medium uppercase tracking-wider transition-colors duration-200"
            >
              {item.name}
            </a>
          ))}
        </nav>

        {/* Mobile Hamburger Button */}
        <div className="flex items-center space-x-4 lg:hidden">
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-gray-300 hover:text-white focus:outline-none p-2"
            aria-label="Toggle menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              {mobileMenuOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                />
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16M4 18h16"
                />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#16181C] border-b border-[#2A2E35] px-4 pt-3 pb-5 space-y-3 w-full">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              onClick={(e) => handleScroll(e, item.href)}
              className="block text-gray-300 hover:text-[#C5A059] text-sm font-medium uppercase tracking-wider py-2 border-b border-gray-800/50"
            >
              {item.name}
            </a>
          ))}
        </div>
      )}
    </header>
  );
}
