import React from "react";

export default function ContactCTA(): React.JSX.Element {
  return (
    <section
      id="contact"
      className="relative z-20 w-full overflow-hidden border-t border-[#2A2E35] bg-[#0E1012] px-4 py-24 sm:px-6 lg:px-8"
    >
      {/* Ambient Background */}
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-1/2 top-0 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#C5A059]/[0.035] blur-[120px]" />
        <div className="absolute -right-40 top-1/3 h-80 w-80 rounded-full bg-[#C5A059]/[0.045] blur-[100px]" />
        <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-[#C5A059]/[0.035] blur-[100px]" />
      </div>

      <div className="relative mx-auto max-w-5xl">
        <div className="group relative overflow-hidden rounded-2xl border border-[#C5A059]/40 bg-gradient-to-br from-[#181B20] via-[#1C1914] to-[#15171A] p-8 text-center shadow-[0_25px_80px_rgba(0,0,0,0.45)] sm:p-14 lg:p-16">
          {/* Premium Border Highlight */}
          <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/[0.025]" />

          {/* Gold Accent */}
          <div className="absolute left-1/2 top-0 h-px w-32 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#C5A059] to-transparent" />

          {/* Decorative Corners */}
          <div className="absolute left-5 top-5 h-10 w-10 border-l border-t border-[#C5A059]/20" />
          <div className="absolute right-5 top-5 h-10 w-10 border-r border-t border-[#C5A059]/20" />
          <div className="absolute bottom-5 left-5 h-10 w-10 border-b border-l border-[#C5A059]/20" />
          <div className="absolute bottom-5 right-5 h-10 w-10 border-b border-r border-[#C5A059]/20" />

          {/* Decorative Glow */}
          <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-[#C5A059]/10 blur-3xl transition-all duration-700 group-hover:bg-[#C5A059]/15" />
          <div className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-[#C5A059]/10 blur-3xl transition-all duration-700 group-hover:bg-[#C5A059]/15" />

          {/* Header */}
          <div className="relative">
            <div className="mb-5 flex items-center justify-center gap-3">
              <span className="h-px w-8 bg-[#C5A059]/50" />

              <span className="text-[10px] font-bold uppercase tracking-[0.28em] text-[#C5A059] sm:text-xs">
                Partner With Dafi Gems Mining
              </span>

              <span className="h-px w-8 bg-[#C5A059]/50" />
            </div>

            <h2 className="mx-auto max-w-3xl text-3xl font-extrabold uppercase leading-[1.08] tracking-tight text-white sm:text-4xl lg:text-5xl">
              Let&apos;s Build a
              <span className="block text-[#C5A059]">
                Sustainable Future Together
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-gray-300 sm:text-[15px]">
              Whether you are an investor seeking ethical mineral partnerships,
              a buyer sourcing high-purity gemstones, or an industry stakeholder
              exploring responsible resource extraction, our team is ready to
              connect.
            </p>
          </div>

          {/* Divider */}
          <div className="mx-auto my-9 flex max-w-xs items-center justify-center gap-3">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent to-[#C5A059]/30" />
            <div className="h-1.5 w-1.5 rotate-45 border border-[#C5A059]/70" />
            <div className="h-px flex-1 bg-gradient-to-l from-transparent to-[#C5A059]/30" />
          </div>

          {/* Contact Details */}
          <div className="relative mx-auto grid w-full max-w-3xl gap-3 sm:grid-cols-2">
            {/* Email */}
            <a
              href="mailto:info@dafigems.com"
              className="group/contact flex items-center gap-4 rounded-xl border border-[#C5A059]/20 bg-[#101215]/80 p-4 text-left transition-all duration-300 hover:border-[#C5A059]/50 hover:bg-[#15181C]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#C5A059]/30 bg-[#20242A] text-[#C5A059]">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.7"
                    d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
                  />
                </svg>
              </div>

              <div>
                <span className="mb-1 block text-[9px] font-bold uppercase tracking-[0.2em] text-gray-500">
                  Email
                </span>

                <span className="text-sm font-bold text-white transition-colors group-hover/contact:text-[#C5A059]">
                  info@dafigems.com
                </span>
              </div>
            </a>

            {/* Phone */}
            {/* <a
              href="tel:+260969304359"
              className="group/contact flex items-center gap-4 rounded-xl border border-[#C5A059]/20 bg-[#101215]/80 p-4 text-left transition-all duration-300 hover:border-[#C5A059]/50 hover:bg-[#15181C]"
            >
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#C5A059]/30 bg-[#20242A] text-[#C5A059]">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.7"
                    d="M3 5a2 2 0 012-2h2.28a2 2 0 011.94 1.515L10 7a2 2 0 01-.55 1.89l-1.27 1.27a16 16 0 006.66 6.66l1.27-1.27A2 2 0 0118 15l2.485.78A2 2 0 0122 17.72V20a2 2 0 01-2 2C10.059 22 2 13.941 2 4a2 2 0 011-1.732"
                  />
                </svg>
              </div>

              <div>
                <span className="mb-1 block text-[9px] font-bold uppercase tracking-[0.2em] text-gray-500">
                  Telephone
                </span>

                <span className="text-sm font-bold text-white transition-colors group-hover/contact:text-[#C5A059]">
                  +260 969 304 359
                </span>
              </div>
            </a> */}

            {/* Head Office */}
            <div className="flex items-start gap-4 rounded-xl border border-[#C5A059]/20 bg-[#101215]/80 p-4 text-left transition-all duration-300 hover:border-[#C5A059]/40">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#C5A059]/30 bg-[#20242A] text-[#C5A059]">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.7"
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16M3 21h18M9 7h1m4 0h1M9 11h1m4 0h1M9 15h1m4 0h1"
                  />
                </svg>
              </div>

              <div>
                <span className="mb-1 block text-[9px] font-bold uppercase tracking-[0.2em] text-gray-500">
                  Head Office
                </span>

                <p className="text-sm font-semibold leading-6 text-white">
                  Lusaka, Zambia
                </p>
              </div>
            </div>

            {/* Mining / Operating Address */}
            <div className="flex items-start gap-4 rounded-xl border border-[#C5A059]/20 bg-[#101215]/80 p-4 text-left transition-all duration-300 hover:border-[#C5A059]/40">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#C5A059]/30 bg-[#20242A] text-[#C5A059]">
                <svg
                  className="h-5 w-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.7"
                    d="M12 21s7-4.35 7-10a7 7 0 10-14 0c0 5.65 7 10 7 10z"
                  />
                  <circle cx="12" cy="11" r="2.2" />
                </svg>
              </div>

              <div>
                <span className="mb-1 block text-[9px] font-bold uppercase tracking-[0.2em] text-gray-500">
                  Operating / Mining Address
                </span>

                <p className="text-sm font-semibold leading-6 text-white">
                  5th Street, Nkana, Chingola,
                  <span className="block text-gray-400">
                    Copperbelt Province, Zambia
                  </span>
                </p>
              </div>
            </div>
          </div>

          {/* Company Identity */}
          <div className="relative mt-8 rounded-xl border border-white/[0.08] bg-white/[0.025] px-5 py-5">
            <div className="flex flex-col items-center justify-center gap-2 sm:flex-row sm:gap-4">
              <span className="text-sm font-extrabold uppercase tracking-[0.12em] text-white">
                Dafi Gems Mining Limited
              </span>

              <span className="hidden h-1 w-1 rounded-full bg-[#C5A059] sm:block" />

              <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#D8B978]">
                Precious &amp; Semi-Precious Gemstone Mining &amp; Export
              </span>

              <span className="hidden h-1 w-1 rounded-full bg-[#C5A059] sm:block" />

              <span className="text-[10px] font-bold tracking-[0.15em] text-[#C5A059]">
                EST. 2021
              </span>
            </div>

            <div className="mt-3 flex flex-col items-center justify-center gap-1 text-[9px] uppercase tracking-[0.16em] text-gray-400 sm:flex-row sm:gap-4">
              <span>Registration No: 120210018509</span>

              <span className="hidden text-[#C5A059]/70 sm:block">•</span>

              <span>Serial No: 1179356</span>
            </div>
          </div>

          {/* Primary CTA */}
          <div className="relative mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="mailto:info@dafigems.com"
              className="group/button relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-lg bg-[#C5A059] px-8 py-3.5 text-xs font-extrabold uppercase tracking-[0.14em] text-black shadow-[0_8px_25px_rgba(197,160,89,0.18)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#D1AD69] hover:shadow-[0_12px_35px_rgba(197,160,89,0.25)] sm:w-auto"
            >
              <span className="relative z-10">Send an Inquiry</span>

              <svg
                className="relative z-10 h-4 w-4 transition-transform duration-300 group-hover/button:translate-x-1"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M5 12h14m-6-6l6 6-6 6"
                />
              </svg>

              <span className="absolute inset-0 -translate-x-full bg-white/20 transition-transform duration-500 group-hover/button:translate-x-full" />
            </a>

            {/* <a
              href="tel:+260969304359"
              className="flex w-full items-center justify-center gap-2 rounded-lg border border-[#C5A059]/30 bg-transparent px-8 py-3.5 text-xs font-bold uppercase tracking-[0.14em] text-white transition-all duration-300 hover:border-[#C5A059] hover:bg-[#C5A059]/5 sm:w-auto"
            >
              <svg
                className="h-4 w-4 text-[#C5A059]"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="1.7"
                  d="M3 5a2 2 0 012-2h2.28a2 2 0 011.94 1.515L10 7a2 2 0 01-.55 1.89l-1.27 1.27a16 16 0 006.66 6.66l1.27-1.27A2 2 0 0118 15l2.485.78A2 2 0 0122 17.72V20a2 2 0 01-2 2C10.059 22 2 13.941 2 4a2 2 0 011-1.732"
                />
              </svg>
              Call +260 969 304 359
            </a> */}
          </div>

          {/* Website + Confidentiality */}
          <div className="relative mt-7 flex flex-col items-center gap-2 text-[10px] uppercase tracking-[0.13em] text-gray-500">
            <a
              href="https://www.dafigems.com"
              target="_blank"
              rel="noopener noreferrer"
              className="text-[#C5A059]/80 transition-colors hover:text-[#C5A059]"
            >
              www.dafigems.com
            </a>

            <span className="text-gray-600">
              Confidential corporate &amp; investor communications
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
