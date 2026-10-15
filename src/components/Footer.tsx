import React from "react";

export default function Footer(): React.JSX.Element {
  return (
    <footer className="relative z-25 bg-gradient-to-b from-[#121417] via-[#0E1012] to-[#0A0C0E] text-white pt-20 pb-10 px-4 sm:px-6 lg:px-8 border-t border-[#C5A059]/30">
      <div className="max-w-7xl mx-auto">
        {/* Spacious 4-Column Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16 border-b border-[#2A2E35]">
          {/* Column 1: Brand & Logo */}
          <div className="space-y-5">
            <div className="flex items-center space-x-3.5 bg-[#181B20] border border-[#C5A059]/40 p-3.5 rounded-2xl shadow-xl w-fit">
              <img
                src="logo.jpg"
                alt="Dafi Gems Mining Logo"
                className="w-10 h-10 object-contain rounded-xl border border-[#C5A059]/30"
              />
              <div>
                <span className="text-sm font-extrabold tracking-wider text-[#f3e5c8] uppercase block leading-tight">
                  Dafi Gems
                </span>
                <span className="text-[10px] text-[#C5A059] font-semibold tracking-widest uppercase">
                  Mining Limited
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-xs sm:text-sm leading-relaxed">
              Pioneering responsible resource extraction, geological surveys,
              and high-purity mineral processing across Zambia with
              uncompromised ethical standards.
            </p>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="space-y-4">
            <h4 className="text-[#C5A059] text-xs font-bold uppercase tracking-widest">
              Quick Navigation
            </h4>
            <ul className="space-y-3 text-xs sm:text-sm">
              <li>
                <a
                  href="#home"
                  className="text-gray-300 hover:text-[#C5A059] transition-colors flex items-center space-x-2.5"
                >
                  <span className="text-[#C5A059] font-bold">›</span>
                  <span>Home</span>
                </a>
              </li>
              <li>
                <a
                  href="#about"
                  className="text-gray-300 hover:text-[#C5A059] transition-colors flex items-center space-x-2.5"
                >
                  <span className="text-[#C5A059] font-bold">›</span>
                  <span>About Us</span>
                </a>
              </li>
              <li>
                <a
                  href="#operations"
                  className="text-gray-300 hover:text-[#C5A059] transition-colors flex items-center space-x-2.5"
                >
                  <span className="text-[#C5A059] font-bold">›</span>
                  <span>Operations</span>
                </a>
              </li>
              <li>
                <a
                  href="#esg"
                  className="text-gray-300 hover:text-[#C5A059] transition-colors flex items-center space-x-2.5"
                >
                  <span className="text-[#C5A059] font-bold">›</span>
                  <span>ESG Commitment</span>
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-gray-300 hover:text-[#C5A059] transition-colors flex items-center space-x-2.5"
                >
                  <span className="text-[#C5A059] font-bold">›</span>
                  <span>Contact Inquiry</span>
                </a>
              </li>
              <li>
                <a
                  href="#broker"
                  className="text-gray-300 hover:text-[#C5A059] transition-colors flex items-center space-x-2.5"
                >
                  <span className="text-[#C5A059] font-bold">›</span>
                  <span>Partner with us</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Contact Channels */}
          <div className="space-y-4">
            <h4 className="text-[#C5A059] text-xs font-bold uppercase tracking-widest">
              Direct Contact
            </h4>
            <div className="space-y-3 text-xs sm:text-sm text-gray-300">
              <div>
                <span className="text-[#f3e5c8] uppercase block text-[10px] tracking-wider font-bold mb-1">
                  Email Inquiry
                </span>
                <a
                  href="mailto:info@dafigems.com"
                  className="hover:text-[#C5A059] transition-colors font-medium"
                >
                  info@dafigems.com
                </a>
              </div>
              {/* <div>
                <span className="text-[#f3e5c8] uppercase block text-[10px] tracking-wider font-bold mb-1">
                  Telephone
                </span>
                <a
                  href="tel:+260969304359"
                  className="hover:text-[#C5A059] transition-colors font-medium"
                >
                  +260 969 304 359
                </a>
              </div> */}
              <div>
                <span className="text-[#f3e5c8] uppercase block text-[10px] tracking-wider font-bold mb-1">
                  Head Office
                </span>
                <p className="text-gray-300">Lusaka, Zambia</p>
              </div>
            </div>
          </div>

          {/* Column 4: Operating / Mining Address */}
          <div className="space-y-4">
            <h4 className="text-[#C5A059] text-xs font-bold uppercase tracking-widest">
              Mining Site Address
            </h4>
            <div className="bg-[#181B20] border border-[#C5A059]/20 p-4 rounded-xl space-y-2">
              <span className="text-[#f3e5c8] uppercase block text-[10px] tracking-wider font-bold">
                Operating Headquarters
              </span>
              <p className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                5th Street, Nkana,
                <br />
                Chingola, Copperbelt Province,
                <br />
                Zambia
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-500">
          <p>
            © {new Date().getFullYear()} Dafi Gems Mining Limited. All rights
            reserved.
          </p>
          <p className="mt-3 sm:mt-0 text-[#C5A059]/90 font-medium tracking-wide">
            Sustainable Mineral Wealth • Zambia
          </p>
        </div>
      </div>
    </footer>
  );
}
