import React from "react";

interface OperationItem {
  id: string;
  title: string;
  description: string;
  image: string;
  icon: React.JSX.Element;
}

interface GalleryItem {
  title: string;
  image: string;
}

export default function Operations(): React.JSX.Element {
  const operationsData: OperationItem[] = [
    {
      id: "exploration",
      title: "Geological Exploration & Resource Survey",
      description:
        "We identify and evaluate mineralized zones through geological mapping, field sampling, resource assessment, and systematic exploration designed to establish commercially viable mineral deposits.",
      image: "/images/operations/exploration.jpg",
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
            d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
          />
        </svg>
      ),
    },

    {
      id: "mining",
      title: "Mining & Excavation",
      description:
        "Our mining operations focus on responsible extraction, earthmoving, pit development, ore handling, and efficient recovery of mineral-bearing material using appropriate heavy mining equipment.",
      image: "/images/operations/mining.jpg",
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
            d="M3 20h18M5 20V9l7-5 7 5v11M8 20v-6h3v6m2 0v-6h3v6"
          />
        </svg>
      ),
    },

    {
      id: "processing",
      title: "Mineral Processing & Gold Recovery",
      description:
        "We process mineral-bearing material through controlled recovery and concentration methods designed to separate valuable minerals, improve recovery rates, and prepare recovered gold for further refining.",
      image: "/images/operations/processing.jpg",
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
            d="M12 3v18m0-18l4 4m-4-4L8 7M5 11h14M5 11l3 3m-3-3l3-3m11 3l-3 3m3-3l-3-3"
          />
        </svg>
      ),
    },
  ];

  const galleryData: GalleryItem[] = [
    {
      title: "Gold Bullion",
      image: "/images/gallery/gold-bullion.jpg",
    },
    {
      title: "Alluvial Gold",
      image: "/images/gallery/alluvial-gold.jpg",
    },
    {
      title: "Heavy Mining Equipment",
      image: "/images/gallery/heavy-equipment.jpg",
    },
    {
      title: "Open-Pit Mining",
      image: "/images/gallery/open-pit-mining.jpg",
    },
  ];

  return (
    <section
      id="operations"
      className="relative z-20 bg-[#121417] py-20 px-4 sm:px-6 lg:px-8 w-full overflow-x-hidden"
    >
      <div className="max-w-7xl mx-auto">
        {/* =========================
            CORE OPERATIONS HEADER
        ========================== */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#C5A059] text-xs sm:text-sm font-semibold tracking-widest uppercase mb-3 block">
            Mining Excellence
          </span>

          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight uppercase">
            Our Core Operations
          </h2>

          <p className="mt-4 text-gray-400 text-sm sm:text-base">
            From geological exploration to responsible extraction and mineral
            recovery, our operations are focused entirely on unlocking
            Zambia&apos;s mineral potential through disciplined and responsible
            mining practices.
          </p>
        </div>

        {/* =========================
            CORE OPERATIONS
        ========================== */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {operationsData.map((op) => (
            <div
              key={op.id}
              className="bg-[#181B20] border border-[#C5A059]/30 rounded-2xl overflow-hidden flex flex-col shadow-xl hover:border-[#C5A059] hover:shadow-[#C5A059]/20 hover:shadow-2xl transition-all duration-300 group"
            >
              {/* Card Header */}
              <div className="p-5 bg-gradient-to-r from-[#1c1914] via-[#221e17] to-[#262016] border-b border-[#C5A059]/20 flex items-center space-x-3.5 min-h-[84px]">
                <div className="p-2.5 bg-[#2b2419] rounded-xl border border-[#C5A059]/30 shadow-inner">
                  {op.icon}
                </div>

                <h3 className="text-sm sm:text-base font-bold text-[#f3e5c8] tracking-wide uppercase leading-snug">
                  {op.title}
                </h3>
              </div>

              {/* Image */}
              <div className="relative h-56 w-full overflow-hidden">
                <img
                  src={op.image}
                  alt={op.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#181B20] via-transparent to-transparent opacity-80" />
              </div>

              {/* Description */}
              <div className="p-6 flex flex-col flex-grow">
                <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                  {op.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* =========================
            OPERATIONS GALLERY
        ========================== */}
        <div id="operations-gallery" className="mt-28">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <span className="text-[#C5A059] text-xs sm:text-sm font-semibold tracking-widest uppercase mb-3 block">
              From The Field
            </span>

            <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight uppercase">
              Mining Operations Gallery
            </h2>

            <p className="mt-4 text-gray-400 text-sm sm:text-base">
              A closer look at the environments, equipment and mineral resources
              at the heart of our operations.
            </p>
          </div>

          {/* Gallery Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {galleryData.map((item) => (
              <div
                key={item.title}
                className="relative h-72 overflow-hidden rounded-2xl border border-[#C5A059]/30 bg-[#181B20] group cursor-pointer"
              >
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />

                {/* Gold corner accent */}
                <div className="absolute top-4 left-4 w-8 h-8 border-l border-t border-[#C5A059]" />

                <div className="absolute bottom-0 left-0 right-0 p-5">
                  <span className="text-[#C5A059] text-[10px] font-semibold tracking-[0.2em] uppercase">
                    Dafi Gems Mining
                  </span>

                  <h3 className="mt-1 text-white text-sm font-bold uppercase tracking-wide">
                    {item.title}
                  </h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
