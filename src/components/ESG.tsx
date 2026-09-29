import React, { useState } from "react";

export default function ESG(): React.JSX.Element {
  const [modalOpen, setModalOpen] = useState<boolean>(false);

  const pillars = [
    {
      number: "01",
      title: "Environmental Stewardship",
      description:
        "We integrate environmental responsibility into mining activities through land rehabilitation, responsible water management, controlled disturbance, and progressive restoration.",
      image: "/images/about/environment.jpg",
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
            d="M12 3c-4.5 2.2-7 5.4-7 9.5C5 17.4 8.1 21 12 21s7-3.6 7-8.5C19 8.4 16.5 5.2 12 3zM12 21v-8m0 0c-1.8-1.2-3.2-2.7-4.2-4.5M12 13c1.8-1.2 3.2-2.7 4.2-4.5"
          />
        </svg>
      ),
    },

    {
      number: "02",
      title: "People & Community",
      description:
        "We seek to create meaningful opportunities for local communities through employment, skills development, local participation, and responsible engagement with our host communities.",
      image: "/images/about/community.jpg",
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
            d="M16 21v-2a4 4 0 00-4-4H6a4 4 0 00-4 4v2m8-6a4 4 0 100-8 4 4 0 000 8zm6-3a3 3 0 100-6m4 15v-2a4 4 0 00-3-3.87"
          />
        </svg>
      ),
    },

    {
      number: "03",
      title: "Safety & Responsible Operations",
      description:
        "Safety is fundamental to our mining operations. We promote disciplined working practices, appropriate equipment standards, risk awareness, and a culture where people are expected to work safely.",
      image: "/images/about/safety.jpg",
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
            d="M12 3l7 4v5c0 4.5-3 8.5-7 10-4-1.5-7-5.5-7-10V7l7-4z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 12l2 2 4-4"
          />
        </svg>
      ),
    },

    {
      number: "04",
      title: "Integrity & Governance",
      description:
        "We conduct our business with accountability, transparency, regulatory compliance, responsible sourcing practices, and respect for the laws governing the mining sector.",
      image: "/images/about/governance.jpg",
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
            d="M12 3l8 4v5c0 4.8-3.4 8.8-8 10-4.6-1.2-8-5.2-8-10V7l8-4z"
          />
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="2"
            d="M9 12l2 2 4-4"
          />
        </svg>
      ),
    },
  ];

  return (
    <section
      id="esg"
      className="relative z-20 bg-[#121417] py-24 px-4 sm:px-6 lg:px-8 w-full overflow-x-hidden border-t border-[#2A2E35]"
    >
      <div className="max-w-7xl mx-auto">
        {/* =====================================================
            SECTION HEADER
        ====================================================== */}

        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-[#C5A059] text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase mb-3 block">
            Sustainability & Responsibility
          </span>

          <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white tracking-tight uppercase">
            Mining With Responsibility
          </h2>

          <div className="w-16 h-[2px] bg-[#C5A059] mx-auto mt-6 mb-6" />

          <p className="text-gray-400 text-sm sm:text-base leading-relaxed">
            Responsible mineral development means creating value while
            protecting the environment, supporting people, maintaining safe
            operations, and conducting business with integrity.
          </p>
        </div>

        {/* =====================================================
            FEATURED ESG IMAGE
        ====================================================== */}

        <div className="relative h-[360px] sm:h-[460px] lg:h-[520px] rounded-2xl overflow-hidden border border-[#C5A059]/30 shadow-2xl group">
          <img
            src="/images/about/mining-environment.jpg"
            alt="Responsible mining operations in Zambia"
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000"
          />

          {/* Overlay */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#080A0C]/95 via-[#080A0C]/60 to-transparent" />

          <div className="absolute inset-0 bg-gradient-to-t from-[#080A0C]/80 via-transparent to-transparent" />

          {/* Gold corner */}
          <div className="absolute top-6 left-6 w-16 h-16 border-l border-t border-[#C5A059]" />

          {/* Content */}
          <div className="absolute left-7 sm:left-12 bottom-8 sm:bottom-12 max-w-xl">
            <span className="inline-block text-[#C5A059] text-[10px] font-bold uppercase tracking-[0.25em] mb-3">
              Responsible Mineral Development
            </span>

            <h3 className="text-2xl sm:text-4xl font-extrabold text-white uppercase leading-tight">
              Protecting The Land.
              <span className="block text-[#C5A059]">
                Creating Lasting Value.
              </span>
            </h3>

            <p className="mt-5 text-gray-300 text-xs sm:text-sm leading-relaxed max-w-lg">
              Our approach to mining considers the full lifecycle of our
              operations — from exploration and extraction through
              rehabilitation and long-term community impact.
            </p>
          </div>
        </div>

        {/* =====================================================
            ESG PILLARS
        ====================================================== */}

        <div className="mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-8">
            <div>
              <span className="text-[#C5A059] text-[10px] font-bold uppercase tracking-[0.2em]">
                Our Framework
              </span>

              <h3 className="mt-2 text-xl sm:text-2xl font-bold text-white uppercase tracking-wide">
                Four Pillars Of Responsibility
              </h3>
            </div>

            <div className="hidden sm:block h-px bg-[#C5A059]/20 flex-1 ml-8 mb-2" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {pillars.map((pillar) => (
              <div
                key={pillar.number}
                className="group bg-[#181B20] border border-[#C5A059]/25 rounded-2xl overflow-hidden hover:border-[#C5A059]/80 transition-all duration-300 shadow-xl"
              >
                {/* Image */}
                <div className="relative h-52 overflow-hidden">
                  <img
                    src={pillar.image}
                    alt={pillar.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#181B20] via-transparent to-black/20" />

                  {/* Number */}
                  <div className="absolute top-4 left-4 w-10 h-10 bg-[#0E1012]/90 border border-[#C5A059]/50 flex items-center justify-center rounded-lg">
                    <span className="text-[#C5A059] text-xs font-bold">
                      {pillar.number}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 sm:p-7">
                  <div className="flex items-start gap-4">
                    <div className="p-3 bg-gradient-to-r from-[#1c1914] to-[#262016] rounded-xl border border-[#C5A059]/30 shrink-0">
                      {pillar.icon}
                    </div>

                    <div>
                      <h4 className="text-sm sm:text-base font-bold text-white uppercase tracking-wide leading-snug">
                        {pillar.title}
                      </h4>

                      <p className="mt-3 text-gray-400 text-xs sm:text-sm leading-relaxed">
                        {pillar.description}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* =====================================================
            COMMITMENT STATEMENT
        ====================================================== */}

        <div className="relative mt-20 rounded-2xl border border-[#C5A059]/30 bg-[#181B20] overflow-hidden">
          <div className="absolute right-0 top-0 w-72 h-72 bg-[#C5A059]/5 rounded-bl-full" />

          <div className="relative z-10 p-8 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-8 items-center">
              <div>
                <span className="text-[#C5A059] text-[10px] font-bold uppercase tracking-[0.25em]">
                  Our Commitment
                </span>

                <h3 className="mt-3 text-xl sm:text-2xl font-bold text-white uppercase tracking-wide">
                  Responsible Mining Is A Long-Term Commitment
                </h3>

                <p className="mt-4 text-gray-400 text-xs sm:text-sm leading-relaxed max-w-3xl">
                  We recognize that mining has a significant impact on people
                  and the environment. Our responsibility is therefore to
                  continuously improve how we explore, extract, process and
                  rehabilitate mineral resources while contributing positively
                  to the communities in which we operate.
                </p>
              </div>

              <button
                onClick={() => setModalOpen(true)}
                className="shrink-0 bg-[#C5A059] hover:bg-[#b08c48] text-black font-bold uppercase tracking-wider px-7 py-3.5 rounded-sm text-xs transition-all duration-300 hover:shadow-lg hover:shadow-[#C5A059]/20"
              >
                Our ESG Framework
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* =====================================================
          ESG MODAL
      ====================================================== */}

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-sm"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="bg-[#181B20] border border-[#C5A059]/40 rounded-2xl max-w-2xl w-full shadow-2xl relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="relative h-40 sm:h-48 overflow-hidden">
              <img
                src="/images/esg/mining-environment.jpg"
                alt="Responsible mining"
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#181B20] to-black/20" />

              <button
                onClick={() => setModalOpen(false)}
                aria-label="Close ESG framework"
                className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center text-gray-300 hover:text-white bg-black/60 hover:bg-black/80 rounded-full border border-white/10 transition-colors"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>

              <div className="absolute bottom-5 left-6 sm:left-8">
                <span className="text-[#C5A059] text-[10px] font-bold uppercase tracking-[0.2em]">
                  Sustainability Framework
                </span>

                <h3 className="mt-1 text-xl sm:text-2xl font-bold text-white uppercase">
                  ESG Commitment
                </h3>
              </div>
            </div>

            {/* Modal Content */}
            <div className="p-6 sm:p-8">
              <div className="space-y-5 text-xs sm:text-sm text-gray-300 leading-relaxed">
                <p>
                  Dafi Gems Mining Limited is committed to integrating
                  environmental, social and governance considerations into our
                  mining activities and business decisions.
                </p>

                <div className="space-y-4">
                  <div className="border-l-2 border-[#C5A059] pl-4">
                    <h4 className="text-white font-bold uppercase text-xs tracking-wide">
                      Environmental Responsibility
                    </h4>

                    <p className="mt-1 text-gray-400">
                      Progressive land rehabilitation, responsible resource use,
                      environmental monitoring and reduction of unnecessary
                      disturbance.
                    </p>
                  </div>

                  <div className="border-l-2 border-[#C5A059] pl-4">
                    <h4 className="text-white font-bold uppercase text-xs tracking-wide">
                      Social Responsibility
                    </h4>

                    <p className="mt-1 text-gray-400">
                      Local employment, skills development, community engagement
                      and respect for the people living around our operating
                      areas.
                    </p>
                  </div>

                  <div className="border-l-2 border-[#C5A059] pl-4">
                    <h4 className="text-white font-bold uppercase text-xs tracking-wide">
                      Governance & Integrity
                    </h4>

                    <p className="mt-1 text-gray-400">
                      Transparent business practices, regulatory compliance,
                      responsible sourcing and accountability throughout our
                      operations.
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setModalOpen(false)}
                className="w-full mt-7 bg-[#C5A059] hover:bg-[#b08c48] text-black font-bold uppercase tracking-wider py-3.5 rounded-xl text-xs transition-colors"
              >
                Close Framework
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
