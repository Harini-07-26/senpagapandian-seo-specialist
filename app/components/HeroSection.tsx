"use client";

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0 hero-gradient" />
      <div className="absolute inset-0 mesh-bg opacity-20" />

      {/* Animated orbs */}
      <div
        className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full blur-3xl opacity-10 animate-float"
        style={{
          background: "radial-gradient(circle, #00b4d8, #0f4c81)",
          animationDelay: "0s",
        }}
      />
      <div
        className="absolute bottom-1/4 right-1/4 w-72 h-72 rounded-full blur-3xl opacity-10 animate-float"
        style={{
          background: "radial-gradient(circle, #1a6cb8, #00b4d8)",
          animationDelay: "2s",
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Left: Text */}
          <div className="text-center lg:text-left space-y-6">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium"
              style={{
                background: "rgba(0,180,216,0.1)",
                border: "1px solid rgba(0,180,216,0.3)",
                color: "#00b4d8",
              }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ background: "#00b4d8" }}
              />
              Available for New Opportunities
            </div>

            {/* Name */}
            <div>
              <h1
                className="font-bold leading-tight"
                style={{
                  fontSize: "clamp(2.5rem, 6vw, 4rem)",
                  color: "#e8f0ff",
                  letterSpacing: "-0.03em",
                }}
              >
                Senpagapandian{" "}
                <span className="gradient-text">N</span>
              </h1>
              <div
                className="mt-2 font-semibold tracking-wide"
                style={{
                  fontSize: "clamp(1rem, 2.5vw, 1.3rem)",
                  color: "#8ba3c8",
                }}
              >
                SENIOR SEO &amp; DIGITAL MARKETING SPECIALIST
              </div>
              <div
                className="text-sm font-medium mt-1"
                style={{ color: "#00b4d8" }}
              >
                SEO Manager · AI Search · Enterprise SEO · AEO · GEO
              </div>
            </div>

            {/* Summary */}
            <p
              className="leading-relaxed max-w-lg mx-auto lg:mx-0"
              style={{
                fontSize: "1rem",
                color: "#8ba3c8",
                lineHeight: 1.75,
              }}
            >
              7+ years of experience developing and executing data-driven SEO
              strategies — specializing in Technical SEO, AI Search Optimization,
              Enterprise SEO, and cutting-edge GEO/AEO strategies to dominate
              modern search landscapes.
            </p>

            {/* CTAs */}
            <div className="flex flex-wrap gap-3 justify-center lg:justify-start">
              <a href="#experience" className="btn-primary">
                <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                View Experience
              </a>
              <a
                href="https://www.linkedin.com/in/senpagapandian/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline"
              >
                <svg width="16" height="16" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
                </svg>
                LinkedIn Profile
              </a>
            </div>

            {/* Stats row */}
            <div className="flex flex-wrap gap-6 justify-center lg:justify-start pt-2">
              {[
                { number: "7+", label: "Years Experience" },
                { number: "2", label: "Companies" },
                { number: "50+", label: "SEO Tools Mastered" },
              ].map((stat) => (
                <div key={stat.label} className="text-center">
                  <div className="stat-number">{stat.number}</div>
                  <div className="text-xs mt-1" style={{ color: "#8ba3c8" }}>
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Profile card */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative">
              {/* Main card */}
              <div
                className="glass-card glow-border rounded-2xl p-8 w-80"
                style={{
                  background: "rgba(13, 21, 38, 0.9)",
                }}
              >
                {/* Avatar */}
                <div className="flex justify-center mb-6">
                  <div
                    className="w-28 h-28 rounded-2xl flex items-center justify-center text-5xl font-black animate-pulse-glow"
                    style={{
                      background: "linear-gradient(135deg, #0f4c81, #00b4d8)",
                    }}
                  >
                    <span className="text-white text-4xl font-bold">SN</span>
                  </div>
                </div>

                <div className="text-center space-y-1 mb-6">
                  <h3 className="font-bold text-lg" style={{ color: "#e8f0ff" }}>
                    Senpagapandian N
                  </h3>
                  <p className="text-xs" style={{ color: "#00b4d8" }}>
                    Senior SEO Analyst → SEO Manager
                  </p>
                  <p className="text-xs" style={{ color: "#8ba3c8" }}>
                    📍 Chennai, India
                  </p>
                </div>

                {/* Skills tags */}
                <div className="flex flex-wrap gap-2 justify-center mb-6">
                  {["Technical SEO", "AI Search", "AEO", "GEO", "Enterprise SEO"].map(
                    (tag) => (
                      <span key={tag} className="skill-pill" style={{ fontSize: "0.75rem", padding: "0.25rem 0.65rem" }}>
                        {tag}
                      </span>
                    )
                  )}
                </div>

                {/* Info rows */}
                <div className="space-y-3">
                  {[
                    { icon: "🏢", label: "Current", value: "Appstars Applications" },
                    { icon: "📅", label: "Experience", value: "2019 – 2026" },
                    { icon: "🎓", label: "Education", value: "SNS College of Technology" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex items-center gap-3 p-2.5 rounded-lg"
                      style={{ background: "rgba(30, 45, 74, 0.4)" }}
                    >
                      <span className="text-lg">{item.icon}</span>
                      <div>
                        <div className="text-xs" style={{ color: "#8ba3c8" }}>
                          {item.label}
                        </div>
                        <div className="text-sm font-medium" style={{ color: "#e8f0ff" }}>
                          {item.value}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Floating badges */}
              <div
                className="absolute -top-4 -right-4 px-3 py-1.5 rounded-full text-xs font-bold"
                style={{
                  background: "linear-gradient(135deg, #f4a823, #e08c0a)",
                  color: "#0a0f1e",
                  boxShadow: "0 4px 16px rgba(244, 168, 35, 0.4)",
                }}
              >
                7+ Years Pro
              </div>
              <div
                className="absolute -bottom-4 -left-4 px-3 py-1.5 rounded-full text-xs font-bold"
                style={{
                  background: "linear-gradient(135deg, #0f4c81, #00b4d8)",
                  color: "white",
                  boxShadow: "0 4px 16px rgba(0, 180, 216, 0.4)",
                }}
              >
                AI Search Expert
              </div>
            </div>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 opacity-50">
          <span className="text-xs" style={{ color: "#8ba3c8" }}>Scroll down</span>
          <div
            className="w-5 h-9 rounded-full border-2 flex items-start justify-center p-1"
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
