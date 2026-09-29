import React from "react";

export default function AboutUs(): React.JSX.Element {
  const coreValues = [
    {
      title: "Responsible Stewardship",
      description:
        "We pursue responsible mineral development through environmental protection, land rehabilitation, safe operations, and respect for the communities surrounding our mining activities.",
      icon: (
        <svg
          className="w-6 h-6 text-[#C5A059]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h1.5a2.5 2.5 0 002.5-2.5V11a2 2 0 012-2h1.055"
          />
        </svg>
      ),
    },

    {
      title: "Technical Excellence",
      description:
        "From geological investigation to mineral recovery, we apply disciplined technical processes, modern equipment, accurate sampling, and rigorous quality controls.",
      icon: (
        <svg
          className="w-6 h-6 text-[#C5A059]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 3v2m6-2v2M9 19v2m6-2v2M5 9H3m2 6H3m18-6h-2m2 6h-2M7 19h10a2 2 0 002-2V7a2 2 0 00-2-2H7a2 2 0 00-2 2v10a2 2 0 002 2z"
          />
        </svg>
      ),
    },

    {
      title: "Integrity & Compliance",
      description:
        "We are committed to responsible sourcing, transparent business practices, regulatory compliance, and maintaining the confidence of our partners and stakeholders.",
      icon: (
        <svg
          className="w-6 h-6 text-[#C5A059]"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"
          />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="about"
      className="relative z-20 bg-[#0E1012] py-24 px-4 sm:px-6 lg:px-8 w-full overflow-x-hidden border-t border-[#2A2E35]"
    >
      <div className="max-w-7xl mx-auto">
        {/* =====================================================
            SECTION INTRO
        ====================================================== */}

        <div className="grid grid-cols-1 lg:grid-cols-[0.9fr_1.1fr] gap-12 lg:gap-16 items-center mb-24">
          {/* Image */}
          <div className="relative group">
            <div className="relative h-[380px] sm:h-[470px] overflow-hidden rounded-2xl border border-[#C5A059]/30 bg-[#181B20]">
              <img
                src="/images/about/zambian-mining.jpg"
                alt="Mining operations in Zambia"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />

              {/* Dark overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#080A0C] via-transparent to-transparent" />

              {/* Gold frame detail */}
              <div className="absolute top-5 left-5 w-16 h-16 border-l border-t border-[#C5A059]" />

              <div className="absolute bottom-0 left-0 right-0 p-7">
                <span className="text-[#C5A059] text-[10px] font-bold uppercase tracking-[0.25em]">
                  Dafi Gems Mining Limited
                </span>

                <h3 className="mt-2 text-xl sm:text-2xl font-bold text-white uppercase tracking-wide">
                  Developing Zambia&apos;s Mineral Potential
                </h3>
              </div>
            </div>

            {/* Floating gold information block */}
            <div className="absolute -bottom-7 -right-4 sm:right-6 bg-[#181B20] border border-[#C5A059]/50 px-6 py-5 rounded-xl shadow-2xl">
              <span className="block text-[#C5A059] text-[10px] uppercase tracking-widest font-bold">
                Established
              </span>

              <span className="block text-white text-2xl font-extrabold mt-1">
                2021
              </span>
            </div>
          </div>

          {/* Introduction Copy */}
          <div>
            <span className="text-[#C5A059] text-xs sm:text-sm font-semibold tracking-widest uppercase mb-3 block">
              About Dafi Gems Mining Limited
            </span>

            <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight uppercase leading-tight">
              Responsible Mining.
              <span className="block text-[#C5A059]">Real Mineral Value.</span>
            </h2>

            <div className="w-16 h-[2px] bg-[#C5A059] mt-6 mb-7" />

            <p className="text-gray-300 text-sm sm:text-base leading-relaxed">
              Dafi Gems Mining Limited is a Zambia-based mining enterprise
              focused on the exploration, extraction, processing and development
              of precious and semi-precious mineral resources.
            </p>

            <p className="mt-5 text-gray-400 text-sm leading-relaxed">
              Our operations are built around disciplined geological
              exploration, responsible extraction, modern mining equipment and
              mineral recovery practices designed to create lasting value from
              Zambia&apos;s natural resources.
            </p>

            {/* Company metadata */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-9 pt-7 border-t border-[#2A2E35]">
              <div>
                <span className="block text-[#C5A059] text-[10px] uppercase tracking-widest font-bold">
                  Head Office
                </span>

                <span className="block text-gray-200 text-xs mt-2">
                  Lusaka, Zambia
                </span>
              </div>

              <div>
                <span className="block text-[#C5A059] text-[10px] uppercase tracking-widest font-bold">
                  Operations
                </span>

                <span className="block text-gray-200 text-xs mt-2">
                  Chingola, Copperbelt
                </span>
              </div>

              <div>
                <span className="block text-[#C5A059] text-[10px] uppercase tracking-widest font-bold">
                  Sector
                </span>

                <span className="block text-gray-200 text-xs mt-2">
                  Mining &amp; Mineral Development
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* =====================================================
            MISSION + VISION / STANDARDS
        ====================================================== */}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-24">
          {/* Mission */}
          <div className="group bg-[#181B20] border border-[#C5A059]/30 rounded-2xl overflow-hidden shadow-xl hover:border-[#C5A059] transition-all duration-300">
            {/* Image */}
            <div className="relative h-60 overflow-hidden">
              <img
                src="/images/about/mining-team.jpg"
                alt="Mining team and heavy equipment"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#181B20] via-transparent to-black/10" />

              <div className="absolute top-5 left-5">
                <span className="px-3 py-2 bg-[#0E1012]/90 border border-[#C5A059]/40 rounded-md text-[#C5A059] text-[10px] font-bold uppercase tracking-widest">
                  Our Mission
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-7 sm:p-9">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 uppercase tracking-wide">
                Unlocking Mineral Value Through Responsible Operations
              </h3>

              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                Our mission is to responsibly develop mineral resources by
                combining sound geological knowledge, efficient extraction,
                modern equipment, strong safety practices and environmental
                responsibility.
              </p>
            </div>
          </div>

          {/* Processing / Standards */}
          <div className="group bg-[#181B20] border border-[#C5A059]/30 rounded-2xl overflow-hidden shadow-xl hover:border-[#C5A059] transition-all duration-300">
            {/* Image */}
            <div className="relative h-60 overflow-hidden">
              <img
                src="/images/about/gold-processing.jpg"
                alt="Gold processing and mineral recovery"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#181B20] via-transparent to-black/10" />

              <div className="absolute top-5 left-5">
                <span className="px-3 py-2 bg-[#0E1012]/90 border border-[#C5A059]/40 rounded-md text-[#C5A059] text-[10px] font-bold uppercase tracking-widest">
                  Processing Standards
                </span>
              </div>
            </div>

            {/* Content */}
            <div className="p-7 sm:p-9">
              <h3 className="text-xl sm:text-2xl font-bold text-white mb-4 uppercase tracking-wide">
                Precision From Ore To Recovered Gold
              </h3>

              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                Our mineral recovery approach emphasizes controlled processing,
                accurate sampling, responsible handling and quality assurance
                throughout the production chain.
              </p>
            </div>
          </div>
        </div>

        {/* =====================================================
            COMPANY STATEMENT
        ====================================================== */}

        <div className="relative mb-24 overflow-hidden rounded-2xl border border-[#C5A059]/30 bg-[#181B20]">
          <div className="absolute inset-0">
            <img
              src="/images/about/open-pit-wide.jpg"
              alt=""
              className="w-full h-full object-cover opacity-25"
            />

            <div className="absolute inset-0 bg-gradient-to-r from-[#0E1012] via-[#0E1012]/95 to-[#0E1012]/50" />
          </div>

          <div className="relative z-10 max-w-3xl px-7 py-14 sm:px-12 sm:py-16">
            <span className="text-[#C5A059] text-[10px] font-bold uppercase tracking-[0.25em]">
              Our Commitment
            </span>

            <h3 className="mt-3 text-2xl sm:text-3xl font-extrabold text-white uppercase tracking-wide leading-tight">
              Building A Mining Enterprise For The Long Term
            </h3>

            <p className="mt-5 text-gray-300 text-sm leading-relaxed">
              We believe responsible mining is about more than extracting
              minerals. It is about developing people, protecting the
              environment, strengthening local economies and building operations
              that can create value for generations.
            </p>
          </div>
        </div>

        {/* =====================================================
            CORE VALUES
        ====================================================== */}

        <div className="text-center mb-12">
          <span className="text-[#C5A059] text-xs font-semibold tracking-widest uppercase">
            What Guides Us
          </span>

          <h3 className="mt-3 text-lg sm:text-2xl font-bold text-[#f3e5c8] uppercase tracking-wide">
            Driven By Core Principles
          </h3>

          <div className="w-12 h-[2px] bg-[#C5A059] mx-auto mt-5" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {coreValues.map((val, idx) => (
            <div
              key={idx}
              className="bg-[#181B20] border border-[#C5A059]/30 rounded-2xl p-6 sm:p-8 flex flex-col shadow-xl hover:border-[#C5A059] hover:shadow-[#C5A059]/20 transition-all duration-300 group"
            >
              {/* Icon */}
              <div className="p-3 bg-gradient-to-r from-[#1c1914] to-[#262016] rounded-xl border border-[#C5A059]/30 w-fit mb-6 shadow-inner group-hover:border-[#C5A059]/60 transition-colors">
                {val.icon}
              </div>

              <h4 className="text-base sm:text-lg font-bold text-white uppercase tracking-wide mb-3">
                {val.title}
              </h4>

              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                {val.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
