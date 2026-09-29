import React from "react";

export default function Hero(): React.JSX.Element {
  return (
    <section className="relative w-full min-h-[600px] lg:min-h-[700px] flex flex-col items-center justify-center text-center px-4 sm:px-6 py-20 bg-black overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 w-full h-full">
        <img
          src="hero.webp"
          alt="Dafi Gems Open Pit Mine"
          className="w-full h-full object-cover opacity-65"
        />
        {/* Dark Overlay for Text Legibility */}
        <div className="absolute inset-0 bg-black/40" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-5xl mx-auto flex flex-col items-center w-full">
        {/* Subtitle / Company Tag */}
        <span className="text-[#C5A059] text-xs sm:text-sm md:text-base font-semibold tracking-widest uppercase mb-3">
          DAFI GEMS MINING LIMITED
        </span>

        {/* Main Title */}
        <h1 className="text-2xl sm:text-4xl md:text-6xl font-extrabold text-white tracking-tight uppercase leading-tight max-w-4xl px-2">
          LEADING THE FUTURE OF RESPONSIBLE GOLD MINING
        </h1>

        {/* Description Paragraph */}
        <p className="mt-5 text-gray-200 text-xs sm:text-base md:text-lg max-w-2xl font-normal leading-relaxed px-4">
          Harnessing the wealth of Zambia's natural resources with environmental
          stewardship, technological innovation, and sustainable practices
        </p>

        {/* Call to Action Button */}
        <div className="mt-8">
          <a
            href="#operations"
            className="inline-block bg-[#C5A059] hover:bg-[#b08c48] text-black text-xs sm:text-sm font-bold uppercase tracking-wider px-6 sm:px-8 py-3.5 rounded-sm transition-all duration-200 shadow-lg"
          >
            EXPLORE OUR OPERATIONS
          </a>
        </div>
      </div>
    </section>
  );
}
