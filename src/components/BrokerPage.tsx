import React, { useState, type SubmitEvent } from "react";

export default function BrokerPage(): React.ReactElement {
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false);

  const handleSubmit = async (
    e: SubmitEvent<HTMLFormElement>,
  ): Promise<void> => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus("idle");

    const form = e.currentTarget;
    const formData = new FormData(form);

    formData.append("access_key", "e117c20f-6557-442f-87c6-1e8616fd0c2a");
    formData.append("subject", "New Broker Application - Dafi Gems");
    formData.append("from_name", "Dafi Gems Broker Portal");

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      if (data.success) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="broker"
      className="relative w-full overflow-hidden border-t border-[#2A2E35] bg-[#0E1012] px-4 py-32 text-white sm:px-6 lg:px-8 lg:py-40"
    >
      {/* Atmospheric lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute left-1/2 top-[-280px] h-[700px] w-[1100px] -translate-x-1/2 rounded-full bg-[#C5A059]/[0.035] blur-[180px]" />
        <div className="absolute bottom-[-300px] left-[-200px] h-[500px] w-[500px] rounded-full bg-[#C5A059]/[0.015] blur-[160px]" />
      </div>

      <div className="relative mx-auto max-w-6xl">
        {/* =====================================================
            HERO
        ====================================================== */}

        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          <div className="mb-9 flex items-center justify-center gap-4">
            <span className="h-px w-12 bg-[#C5A059]/50" />

            <span className="text-[10px] font-bold uppercase tracking-[0.32em] text-[#C5A059] sm:text-xs">
              Broker Partnership
            </span>

            <span className="h-px w-12 bg-[#C5A059]/50" />
          </div>

          <h2 className="text-4xl font-extrabold uppercase leading-[0.98] tracking-[-0.03em] sm:text-5xl lg:text-7xl">
            Turn Connections Into
            <span className="block pt-2 text-[#C5A059]">
              Commercial Opportunities
            </span>
          </h2>

          <p className="mx-auto mt-9 max-w-2xl text-center text-sm leading-8 text-gray-400 sm:text-base">
            Dafi Gems works with credible brokers and commercial intermediaries
            who connect responsible mineral production with qualified buyers,
            markets, and strategic partners.
          </p>
        </div>

        {/* =====================================================
            POSITIONING STRIP
        ====================================================== */}

        <div className="mx-auto mt-20 max-w-4xl border-y border-[#C5A059]/10 py-7 sm:mt-24">
          <div className="grid gap-6 text-center sm:grid-cols-3 sm:divide-x sm:divide-[#C5A059]/10">
            <BrokerStat label="Responsible" text="Mineral Development" />

            <BrokerStat label="Commercial" text="Market Connections" />

            <BrokerStat label="Long-Term" text="Strategic Relationships" />
          </div>
        </div>

        {/* =====================================================
            OPPORTUNITY
        ====================================================== */}

        <div className="mt-32 sm:mt-40 lg:mt-48">
          {/* Opportunity introduction */}
          <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#C5A059]">
              The Opportunity
            </span>

            <h3 className="mt-5 text-3xl font-extrabold uppercase leading-[1.05] tracking-tight sm:text-4xl lg:text-5xl">
              Your Network.
              <span className="block text-[#C5A059]">Our Resources.</span>
            </h3>

            <p className="mx-auto mt-7 max-w-2xl text-center text-sm leading-8 text-gray-400 sm:text-base">
              Strong commercial relationships begin with the right connections.
              If your network includes qualified buyers, traders, refineries,
              procurement organizations, or other serious market participants,
              there may be an opportunity to work together.
            </p>
          </div>

          {/* Opportunity cards */}
          <div className="mt-16 grid gap-5 md:grid-cols-3 lg:mt-20">
            <BrokerCard
              number="01"
              title="Connect"
              text="Introduce credible buyers and commercial partners within your network."
            />

            <BrokerCard
              number="02"
              title="Develop"
              text="Work with our commercial team to assess and develop legitimate supply opportunities."
            />

            <BrokerCard
              number="03"
              title="Grow"
              text="Build relationships that create sustainable value across the mineral supply chain."
            />
          </div>
        </div>

        {/* =====================================================
            COMMERCIAL STATEMENT
        ====================================================== */}

        <div className="relative mt-24 overflow-hidden border border-[#C5A059]/15 bg-[#14171A] px-7 py-12 sm:mt-32 sm:px-12 sm:py-16 lg:px-20">
          <div className="absolute left-0 top-0 h-full w-px bg-gradient-to-b from-transparent via-[#C5A059]/60 to-transparent" />

          <div className="max-w-4xl">
            <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#C5A059]">
              Built Around Credibility
            </span>

            <p className="mt-6 text-xl font-medium leading-relaxed text-gray-200 sm:text-2xl lg:text-3xl">
              We value relationships that are built on
              <span className="text-[#C5A059]"> trust, transparency, </span>
              and a clear understanding of the market.
            </p>
          </div>
        </div>

        {/* =====================================================
            APPLICATION INTRO
        ====================================================== */}
        <div className="mx-auto mt-36 flex max-w-3xl flex-col items-center text-center sm:mt-44">
          <div className="mb-7 h-px w-12 bg-[#C5A059]/50" />

          <span className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#C5A059]">
            Start a Conversation
          </span>

          <h3 className="mt-5 text-3xl font-extrabold uppercase tracking-tight sm:text-4xl lg:text-5xl">
            Become an Authorized Broker
          </h3>

          <p className="mx-auto mt-7 max-w-xl text-center text-sm leading-8 text-gray-500 sm:text-base">
            Tell us a little about yourself and the market you operate in. Our
            team will review your profile and reach out where there is a
            suitable commercial opportunity.
          </p>
        </div>

        {/* =====================================================
            FORM
        ====================================================== */}

        <div className="mx-auto mt-16 max-w-3xl sm:mt-20">
          <div className="relative border border-[#C5A059]/25 bg-[#181B20] p-7 sm:p-10 lg:p-14">
            {/* Gold accent */}
            <div className="absolute left-12 right-12 top-0 h-px bg-gradient-to-r from-transparent via-[#C5A059] to-transparent" />

            <form onSubmit={handleSubmit} className="space-y-8">
              {/* NAME */}
              <BrokerField
                label="Full Name"
                name="name"
                type="text"
                placeholder="Your full name"
                required
              />

              {/* EMAIL */}
              <BrokerField
                label="Email Address"
                name="email"
                type="email"
                placeholder="you@company.com"
                required
              />

              <input type="hidden" name="replyto" value="%email%" />

              {/* PHONE + COMPANY */}
              <div className="grid gap-8 sm:grid-cols-2">
                <BrokerField
                  label="Phone Number"
                  name="phone"
                  type="tel"
                  placeholder="+260 700 000 000"
                  required
                />

                <BrokerField
                  label="Company"
                  name="company"
                  type="text"
                  placeholder="Company name (optional)"
                />
              </div>

              {/* MARKET */}
              <div>
                <label
                  htmlFor="message"
                  className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400"
                >
                  Market / Buyer Network
                </label>

                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  placeholder="Tell us about your market, buyer network or region..."
                  className="w-full resize-none border border-[#34383E] bg-[#101215] px-5 py-4 text-sm leading-7 text-white outline-none transition-all placeholder:text-gray-600 focus:border-[#C5A059]/70 focus:bg-[#141618] focus:ring-1 focus:ring-[#C5A059]/15"
                />
              </div>

              {/* SUBMIT */}
              <div className="pt-3">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group flex w-full items-center justify-center gap-3 bg-[#C5A059] px-8 py-5 text-xs font-extrabold uppercase tracking-[0.18em] text-black transition-all duration-300 hover:bg-[#D1AD69] hover:shadow-[0_15px_40px_rgba(197,160,89,0.18)] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <span>
                    {isSubmitting
                      ? "Submitting Application..."
                      : "Submit Broker Application"}
                  </span>

                  {!isSubmitting && (
                    <svg
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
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
                  )}
                </button>
              </div>

              {/* STATUS */}
              {status === "success" && (
                <div className="border border-emerald-500/20 bg-emerald-500/[0.05] px-5 py-4 text-center text-xs leading-6 text-emerald-400">
                  Application received. Our team will review your details and
                  contact you directly.
                </div>
              )}

              {status === "error" && (
                <div className="border border-red-500/20 bg-red-500/[0.05] px-5 py-4 text-center text-xs leading-6 text-red-400">
                  Something went wrong. Please try again or contact
                  info@dafigems.com.
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =============================================================
   STAT
============================================================= */

interface BrokerStatProps {
  label: string;
  text: string;
}

function BrokerStat({ label, text }: BrokerStatProps): React.ReactElement {
  return (
    <div className="px-5">
      <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#C5A059]">
        {label}
      </span>

      <p className="mt-2 text-xs uppercase tracking-[0.08em] text-gray-500">
        {text}
      </p>
    </div>
  );
}

/* =============================================================
   OPPORTUNITY CARD
============================================================= */

interface BrokerCardProps {
  number: string;
  title: string;
  text: string;
}

function BrokerCard({
  number,
  title,
  text,
}: BrokerCardProps): React.ReactElement {
  return (
    <div className="group relative min-h-[250px] border border-[#2A2E35] bg-[#131619] p-8 transition-all duration-500 hover:border-[#C5A059]/30 hover:bg-[#16191C] sm:p-9">
      <div className="absolute right-7 top-7 text-[10px] font-bold tracking-[0.2em] text-[#C5A059]/50">
        {number}
      </div>

      <div className="flex h-full flex-col justify-between">
        <div>
          <div className="mb-10 h-px w-8 bg-[#C5A059]/50 transition-all duration-500 group-hover:w-14 group-hover:bg-[#C5A059]" />

          <h4 className="text-lg font-extrabold uppercase tracking-[0.08em] text-white">
            {title}
          </h4>
        </div>

        <p className="mt-12 max-w-sm text-sm leading-7 text-gray-500">{text}</p>
      </div>
    </div>
  );
}

/* =============================================================
   FORM FIELD
============================================================= */

interface BrokerFieldProps {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  required?: boolean;
}

function BrokerField({
  label,
  name,
  type,
  placeholder,
  required = false,
}: BrokerFieldProps): React.ReactElement {
  return (
    <div>
      <label
        htmlFor={name}
        className="mb-3 block text-[10px] font-bold uppercase tracking-[0.2em] text-gray-400"
      >
        {label}

        {required ? (
          <span className="ml-1 text-[#C5A059]">*</span>
        ) : (
          <span className="ml-2 normal-case tracking-normal text-gray-600">
            Optional
          </span>
        )}
      </label>

      <input
        id={name}
        name={name}
        type={type}
        required={required}
        placeholder={placeholder}
        className="w-full border border-[#34383E] bg-[#101215] px-5 py-4 text-sm text-white outline-none transition-all placeholder:text-gray-600 focus:border-[#C5A059]/70 focus:bg-[#141618] focus:ring-1 focus:ring-[#C5A059]/15"
      />
    </div>
  );
}
