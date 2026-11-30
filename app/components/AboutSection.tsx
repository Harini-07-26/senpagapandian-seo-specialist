"use client";

export default function AboutSection() {
  return (
    <section id="about" className="py-24 relative">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-4"
            style={{
              background: "rgba(0,180,216,0.08)",
              border: "1px solid rgba(0,180,216,0.2)",
              color: "#00b4d8",
            }}
          >
            About Me
          </div>
          <h2 className="section-heading gradient-text-blue">
            Professional Summary
          </h2>
          <div className="section-divider mt-4" />
        </div>

        <div className="grid lg:grid-cols-5 gap-10 items-start">
          {/* Left: Summary card */}
          <div
            className="lg:col-span-3 glass-card glow-border rounded-2xl p-8 space-y-5"
          >
            <div
              className="inline-flex items-center gap-2 text-sm font-semibold"
              style={{ color: "#00b4d8" }}
            >
              <div
                className="w-6 h-6 rounded flex items-center justify-center"
                style={{ background: "rgba(0,180,216,0.15)" }}
              >
                <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path d="M13 10V3L4 14h7v7l9-11h-7z" />
                </svg>
              </div>
              Professional Overview
            </div>

            <p className="leading-relaxed" style={{ color: "#b0c4de", lineHeight: 1.8 }}>
              An accomplished <strong style={{ color: "#e8f0ff" }}>SEO and Digital Marketing professional</strong> with
              7+ years of experience developing and executing data-driven SEO strategies to significantly enhance
              organic search performance, brand authority, and business growth.
            </p>
            <p className="leading-relaxed" style={{ color: "#b0c4de", lineHeight: 1.8 }}>
              Expertise spans the full spectrum — from core{" "}
              <strong style={{ color: "#00b4d8" }}>Technical SEO</strong>, On-Page and Off-Page optimization, to
              advanced{" "}
              <strong style={{ color: "#00b4d8" }}>AI Search Optimization (AEO &amp; GEO)</strong>, enabling brands
              to thrive in next-generation search ecosystems including Google AI Overviews and generative search
              experiences.
            </p>
            <p className="leading-relaxed" style={{ color: "#b0c4de", lineHeight: 1.8 }}>
              Proficient in leveraging cutting-edge AI tools — ChatGPT, Google Gemini, and Claude — to streamline
              SEO workflows, accelerate content planning, and conduct deep competitor intelligence.
            </p>

            {/* Core values */}
            <div className="grid sm:grid-cols-2 gap-3 pt-2">
              {[
                { icon: "🎯", label: "Data-Driven Strategy" },
                { icon: "🤖", label: "AI-Powered SEO" },
                { icon: "🌍", label: "International SEO" },
                { icon: "📈", label: "Growth-Focused" },
              ].map((item) => (
                <div
                  key={item.label}
                  className="flex items-center gap-3 p-3 rounded-lg"
                  style={{
                    background: "rgba(30, 45, 74, 0.4)",
                    border: "1px solid rgba(30, 45, 74, 0.6)",
                  }}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="text-sm font-medium" style={{ color: "#c8d8f0" }}>
                    {item.label}
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Key metrics */}
          <div className="lg:col-span-2 space-y-4">
            {[
              {
                icon: "🔍",
                title: "Technical SEO Mastery",
                desc: "Deep expertise in crawling, indexing, Core Web Vitals, schema markup, and site architecture.",
                color: "#00b4d8",
              },
              {
                icon: "🤖",
                title: "AI Search & AEO",
                desc: "Pioneering AEO/GEO strategies for visibility in ChatGPT, Gemini, Perplexity, and Google AI Overviews.",
                color: "#90e0ef",
              },
              {
                icon: "🌐",
                title: "Enterprise & International",
                desc: "Scaled SEO strategies across international markets, managing complex multilingual architectures.",
                color: "#f4a823",
              },
              {
                icon: "📊",
                title: "Analytics & Reporting",
                desc: "Expert in GA4, Google Search Console, and data-driven performance measurement and optimization.",
                color: "#00b4d8",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="glass-card rounded-xl p-5 transition-all duration-300 hover:translate-x-1"
                style={{
                  borderLeft: `3px solid ${item.color}`,
                  borderTop: "1px solid rgba(30, 45, 74, 0.6)",
                  borderRight: "1px solid rgba(30, 45, 74, 0.6)",
                  borderBottom: "1px solid rgba(30, 45, 74, 0.6)",
                }}
              >
                <div className="flex items-start gap-3">
                  <span className="text-2xl mt-0.5">{item.icon}</span>
                  <div>
                    <h4 className="font-semibold text-sm mb-1" style={{ color: "#e8f0ff" }}>
                      {item.title}
                    </h4>
                    <p className="text-xs leading-relaxed" style={{ color: "#8ba3c8" }}>
                      {item.desc}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
