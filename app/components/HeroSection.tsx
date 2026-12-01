"use client";

import Image from "next/image";

const channels = [
  "Technical & Enterprise SEO",
  "AEO & GEO (AI Overviews)",
  "Content & Search Intent",
  "Digital PR & Authority Links",
  "GA4 & Conversion Growth",
];

const kpis = [
  { value: "7+ Yrs", label: "Digital & SEO Growth", accent: "#00b4d8" },
  { value: "Page 3 → #1", label: "SERP Turnarounds", accent: "#f4a823" },
  { value: "AEO / GEO", label: "AI Search Visibility", accent: "#90e0ef" },
  { value: "50+", label: "SEO & MarTech Stack", accent: "#00b4d8" },
];

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20 pb-14"
    >
      {/* Background layers */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 mesh-bg opacity-20" />

      {/* Ambient domain-matched glows (ocean cyan + warm gold studio rim) */}
      <div
        className="absolute -top-24 -left-24 w-[440px] h-[440px] rounded-full blur-3xl opacity-15 animate-float pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #00b4d8, #0f4c81 70%, transparent)",
          animationDelay: "0s",
        }}
      />
      <div
        className="absolute bottom-10 right-0 w-[420px] h-[420px] rounded-full blur-3xl opacity-15 animate-float pointer-events-none"
        style={{
          background:
            "radial-gradient(circle, #f4a823, #0f4c81 70%, transparent)",
          animationDelay: "2s",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-8 lg:py-12">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* Left Column: Digital Marketing & SEO Leadership Pitch */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            {/* Top Status + Search-Intent Pill */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-3">
              <div
                className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs sm:text-sm font-medium"
                style={{
                  background: "rgba(0, 180, 216, 0.1)",
                  border: "1px solid rgba(0, 180, 216, 0.3)",
                  color: "#90e0ef",
                }}
              >
                <span
                  className="w-2 h-2 rounded-full animate-pulse"
                  style={{
                    background: "#22c55e",
                    boxShadow: "0 0 8px #22c55e",
                  }}
                />
                Open to SEO Manager &amp; Growth Roles
              </div>

              <div
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium"
                style={{
                  background: "rgba(244, 168, 35, 0.1)",
                  border: "1px solid rgba(244, 168, 35, 0.28)",
                  color: "#f4a823",
                }}
              >
                <span>📍</span> Chennai · Global Markets
              </div>
            </div>

            {/* SERP-Inspired Digital Marketing Query Bar */}
            <div
              className="hidden sm:inline-flex items-center gap-3 px-4 py-2 rounded-xl max-w-full"
              style={{
                background: "rgba(13, 21, 38, 0.85)",
                border: "1px solid rgba(30, 45, 74, 0.9)",
                boxShadow: "0 8px 24px rgba(0, 0, 0, 0.25)",
              }}
            >
              <svg
                width="15"
                height="15"
                fill="none"
                stroke="#00b4d8"
                strokeWidth="2.2"
                viewBox="0 0 24 24"
                className="flex-shrink-0"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="M21 21l-4.35-4.35" />
              </svg>
              <span
                className="text-xs font-mono truncate"
                style={{ color: "#8ba3c8" }}
              >
                organic-growth /{" "}
                <span style={{ color: "#e8f0ff" }}>
                  rank #1 · google-ai-overviews · qualified-leads
                </span>
              </span>
              <span
                className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded"
                style={{
                  background: "rgba(0, 180, 216, 0.15)",
                  color: "#00b4d8",
                }}
              >
                SEO + AI
              </span>
            </div>

            {/* Name & Role */}
            <div className="space-y-2">
              <h1
                className="font-bold leading-[1.08]"
                style={{
                  fontSize: "clamp(2.4rem, 5.5vw, 4rem)",
                  color: "#e8f0ff",
                  letterSpacing: "-0.03em",
                }}
              >
                Senpagapandian <span className="gradient-text">N</span>
              </h1>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 pt-1">
                <span
                  className="font-semibold tracking-wide"
                  style={{
                    fontSize: "clamp(0.95rem, 2.2vw, 1.2rem)",
                    color: "#c8d8f0",
                  }}
                >
                  SENIOR SEO &amp; DIGITAL MARKETING SPECIALIST
                </span>
                <span
                  className="px-2.5 py-0.5 rounded-md text-xs font-bold tracking-wider uppercase"
                  style={{
                    background:
                      "linear-gradient(135deg, rgba(244,168,35,0.2), rgba(244,168,35,0.08))",
                    border: "1px solid rgba(244, 168, 35, 0.4)",
                    color: "#f4a823",
                  }}
                >
                  SEO Manager
                </span>
              </div>
            </div>

            {/* Digital Marketing Summary */}
            <p
              className="leading-relaxed max-w-xl mx-auto lg:mx-0"
              style={{
                fontSize: "1.02rem",
                color: "#8ba3c8",
                lineHeight: 1.75,
              }}
            >
              7+ years architecting data-driven organic growth engines — uniting{" "}
              <span style={{ color: "#e8f0ff", fontWeight: 500 }}>
                Technical &amp; Enterprise SEO
              </span>
              ,{" "}
              <span style={{ color: "#00b4d8", fontWeight: 500 }}>
                Answer &amp; Generative Engine Optimization (AEO / GEO)
              </span>
              , Digital PR, and conversion-focused content strategy to turn
              search intent into measurable business revenue.
            </p>

            {/* Core Digital Marketing Channels */}
            <div className="flex flex-wrap gap-2 justify-center lg:justify-start">
              {channels.map((channel) => (
                <span key={channel} className="skill-pill">
                  {channel}
                </span>
              ))}
            </div>

            {/* Primary CTAs */}
            <div className="flex flex-wrap gap-3.5 justify-center lg:justify-start pt-1">
              <a href="#experience" className="btn-primary">
                <svg
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M3 3v18h18" />
                  <path d="M7 14l4-4 4 3 5-6" />
                </svg>
                Explore SEO Impact
              </a>
              <a href="#contact" className="btn-outline">
                <svg
                  width="16"
                  height="16"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                </svg>
                Let&apos;s Grow Your Brand
              </a>
              <a
                href="https://www.linkedin.com/in/senpagapandian/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn Profile"
                className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg text-sm font-semibold transition-all duration-300 hover:-translate-y-0.5"
                style={{
                  background: "rgba(13, 21, 38, 0.85)",
                  border: "1px solid rgba(30, 45, 74, 0.9)",
                  color: "#90c8f8",
                  textDecoration: "none",
                }}
              >
                <svg
                  width="16"
                  height="16"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
                LinkedIn
              </a>
            </div>

            {/* Digital Marketing KPI Strip */}
            <div
              className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-2xl glass-card mt-2"
              style={{ border: "1px solid rgba(30, 45, 74, 0.85)" }}
            >
              {kpis.map((kpi) => (
                <div
                  key={kpi.label}
                  className="text-center lg:text-left px-2 py-1"
                >
                  <div
                    className="font-extrabold text-lg sm:text-xl tracking-tight"
                    style={{ color: kpi.accent }}
                  >
                    {kpi.value}
                  </div>
                  <div
                    className="text-[11px] mt-0.5"
                    style={{ color: "#8ba3c8" }}
                  >
                    {kpi.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Executive Portrait + Digital Marketing Telemetry */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[380px] mx-auto lg:mx-0">
              {/* Dual-tone studio halo behind portrait */}
              <div
                className="absolute -inset-4 rounded-[2rem] blur-2xl opacity-35 pointer-events-none"
                style={{
                  background:
                    "linear-gradient(135deg, rgba(0,180,216,0.45), rgba(15,76,129,0.25), rgba(244,168,35,0.4))",
                }}
              />

              {/* Gradient border wrapper */}
              <div
                className="relative rounded-3xl p-[1.5px] group"
                style={{
                  background:
                    "linear-gradient(145deg, rgba(0,180,216,0.7), rgba(30,45,74,0.8) 48%, rgba(244,168,35,0.65))",
                  boxShadow: "0 24px 60px rgba(0, 0, 0, 0.55)",
                }}
              >
                {/* Portrait Container */}
                <div
                  className="relative rounded-[22px] overflow-hidden aspect-[4/5]"
                  style={{ background: "#0d1526" }}
                >
                  <Image
                    src="/pandi.jpeg"
                    alt="Senpagapandian N — Senior SEO & Digital Marketing Specialist"
                    fill
                    preload
                    sizes="(max-width: 768px) 90vw, 380px"
                    className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                  />

                  {/* Subtle top-right live badge inside frame */}
                  <div
                    className="absolute top-4 left-4 px-3 py-1 rounded-full text-[11px] font-semibold flex items-center gap-1.5 backdrop-blur-md"
                    style={{
                      background: "rgba(10, 15, 30, 0.72)",
                      border: "1px solid rgba(0, 180, 216, 0.35)",
                      color: "#e8f0ff",
                    }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full"
                      style={{ background: "#00b4d8" }}
                    />
                    SEO &amp; Growth Leader
                  </div>

                  {/* Bottom gradient scrim for crisp contrast */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-44 pointer-events-none"
                    style={{
                      background:
                        "linear-gradient(to top, rgba(10, 15, 30, 0.96) 15%, rgba(10, 15, 30, 0.72) 55%, transparent 100%)",
                    }}
                  />

                  {/* Integrated Executive Overlay Card */}
                  <div className="absolute inset-x-0 bottom-0 p-5">
                    <div className="flex items-end justify-between gap-3">
                      <div>
                        <div className="flex items-center gap-1.5">
                          <h2
                            className="font-bold text-lg leading-tight"
                            style={{ color: "#e8f0ff" }}
                          >
                            Senpagapandian N
                          </h2>
                          <span
                            title="Verified SEO Specialist"
                            className="inline-flex items-center justify-center w-4 h-4 rounded-full text-[10px]"
                            style={{
                              background: "#00b4d8",
                              color: "#0a0f1e",
                            }}
                          >
                            ✓
                          </span>
                        </div>
                        <p
                          className="text-xs font-medium mt-0.5"
                          style={{ color: "#90e0ef" }}
                        >
                          Senior SEO Analyst · Appstars Applications
                        </p>
                      </div>
                      <span
                        className="px-2.5 py-1 rounded-lg text-[11px] font-bold flex-shrink-0"
                        style={{
                          background: "rgba(244, 168, 35, 0.18)",
                          border: "1px solid rgba(244, 168, 35, 0.4)",
                          color: "#f4a823",
                        }}
                      >
                        7+ Yrs
                      </span>
                    </div>

                    {/* Tool stack micro strip */}
                    <div
                      className="mt-3 pt-2.5 flex items-center justify-between text-[11px]"
                      style={{
                        borderTop: "1px solid rgba(139, 163, 200, 0.18)",
                        color: "#8ba3c8",
                      }}
                    >
                      <span>GA4 · GSC · Semrush · Ahrefs</span>
                      <span style={{ color: "#00b4d8" }}>AEO &amp; GEO</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Floating Digital Marketing Widget 1: Top-Right SERP Growth */}
              <div
                className="hidden sm:flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl glass-card animate-float absolute -top-5 -right-5 z-20"
                style={{
                  border: "1px solid rgba(244, 168, 35, 0.45)",
                  boxShadow: "0 12px 30px rgba(0, 0, 0, 0.45)",
                  animationDelay: "0.4s",
                }}
              >
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold"
                  style={{
                    background: "rgba(244, 168, 35, 0.16)",
                    color: "#f4a823",
                  }}
                >
                  #1
                </div>
                <div>
                  <div
                    className="text-[10px] uppercase tracking-wider font-semibold"
                    style={{ color: "#8ba3c8" }}
                  >
                    SERP Ranking
                  </div>
                  <div
                    className="text-xs font-bold"
                    style={{ color: "#e8f0ff" }}
                  >
                    Page 3 → Page 1
                  </div>
                </div>
              </div>

              {/* Floating Digital Marketing Widget 2: Mid-Left Organic Growth Sparkline */}
              <div
                className="hidden sm:block px-3.5 py-2.5 rounded-xl glass-card animate-float absolute top-1/2 -left-8 -translate-y-1/2 z-20"
                style={{
                  border: "1px solid rgba(0, 180, 216, 0.4)",
                  boxShadow: "0 12px 30px rgba(0, 0, 0, 0.45)",
                  animationDelay: "1.6s",
                }}
              >
                <div className="flex items-center justify-between gap-3 mb-1">
                  <span
                    className="text-[10px] uppercase tracking-wider font-semibold"
                    style={{ color: "#90e0ef" }}
                  >
                    Organic Growth
                  </span>
                  <span
                    className="text-[10px] font-bold"
                    style={{ color: "#22c55e" }}
                  >
                    ▲ AI + Search
                  </span>
                </div>
                <svg
                  width="116"
                  height="30"
                  viewBox="0 0 116 30"
                  fill="none"
                  aria-hidden="true"
                >
                  <defs>
                    <linearGradient
                      id="heroGrowthFill"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="0%"
                        stopColor="#00b4d8"
                        stopOpacity="0.35"
                      />
                      <stop offset="100%" stopColor="#00b4d8" stopOpacity="0" />
                    </linearGradient>
                    <linearGradient
                      id="heroGrowthLine"
                      x1="0"
                      y1="0"
                      x2="1"
                      y2="0"
                    >
                      <stop offset="0%" stopColor="#00b4d8" />
                      <stop offset="100%" stopColor="#f4a823" />
                    </linearGradient>
                  </defs>
                  <path
                    d="M2 26 C22 24, 34 18, 52 19 C68 20, 82 9, 114 3 L114 29 L2 29 Z"
                    fill="url(#heroGrowthFill)"
                  />
                  <path
                    d="M2 26 C22 24, 34 18, 52 19 C68 20, 82 9, 114 3"
                    stroke="url(#heroGrowthLine)"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                  />
                  <circle cx="114" cy="3" r="3" fill="#f4a823" />
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="hidden md:flex flex-col items-center gap-1.5 mt-10 opacity-50">
          <span className="text-xs" style={{ color: "#8ba3c8" }}>
            Scroll to explore
          </span>
          <div
            className="w-5 h-8 rounded-full border-2 flex items-start justify-center p-1"
            style={{ borderColor: "rgba(139, 163, 200, 0.4)" }}
          >
            <div
              className="w-1 h-2 rounded-full animate-bounce"
              style={{ background: "#00b4d8" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
