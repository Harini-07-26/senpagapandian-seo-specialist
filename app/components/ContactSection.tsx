"use client";

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, rgba(15, 76, 129, 0.15), transparent)",
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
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
            Get In Touch
          </div>
          <h2 className="section-heading gradient-text-blue">
            Let&apos;s Work Together
          </h2>
          <p
            className="mt-4 max-w-xl mx-auto leading-relaxed"
            style={{ color: "#8ba3c8", fontSize: "1rem" }}
          >
            Ready to elevate your SEO strategy and dominate search rankings?
            Let&apos;s connect and discuss how I can drive organic growth for your brand.
          </p>
          <div className="section-divider mt-4" />
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-4">
            <div
              className="glass-card rounded-2xl p-6"
              style={{ border: "1px solid rgba(30, 45, 74, 0.8)" }}
            >
              <h3
                className="font-bold text-base mb-5"
                style={{ color: "#e8f0ff" }}
              >
                Contact Information
              </h3>
              <div className="space-y-4">
                {[
                  {
                    icon: "📍",
                    label: "Location",
                    value: "Chennai, Tamil Nadu, India",
                    href: null,
                    color: "#00b4d8",
                  },
                  {
                    icon: "💼",
                    label: "LinkedIn",
                    value: "linkedin.com/in/senpagapandian",
                    href: "https://www.linkedin.com/in/senpagapandian/",
                    color: "#0072b1",
                  },
                  {
                    icon: "🔍",
                    label: "Specialty",
                    value: "SEO & AI Search Optimization",
                    href: null,
                    color: "#f4a823",
                  },
                  {
                    icon: "✅",
                    label: "Status",
                    value: "Open to Opportunities",
                    href: null,
                    color: "#22c55e",
                  },
                ].map((item) => (
                  <div key={item.label} className="flex items-start gap-3">
                    <div
                      className="w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 text-lg"
                      style={{
                        background: `${item.color}15`,
                        border: `1px solid ${item.color}30`,
                      }}
                    >
                      {item.icon}
                    </div>
                    <div>
                      <div className="text-xs" style={{ color: "#8ba3c8" }}>
                        {item.label}
                      </div>
                      {item.href ? (
                        <a
                          href={item.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-sm font-medium transition-colors hover:opacity-80"
                          style={{ color: item.color, textDecoration: "none" }}
                        >
                          {item.value}
                        </a>
                      ) : (
                        <div
                          className="text-sm font-medium"
                          style={{ color: "#c8d8f0" }}
                        >
                          {item.value}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* LinkedIn CTA */}
            <a
              href="https://www.linkedin.com/in/senpagapandian/"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary w-full justify-center"
              style={{ width: "100%", display: "flex" }}
            >
              <svg width="18" height="18" fill="currentColor" viewBox="0 0 24 24">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
              Connect on LinkedIn
            </a>
          </div>

          {/* Right: What I offer */}
          <div className="lg:col-span-3">
            <div
              className="glass-card rounded-2xl p-6"
              style={{ border: "1px solid rgba(30, 45, 74, 0.8)" }}
            >
              <h3
                className="font-bold text-base mb-5"
                style={{ color: "#e8f0ff" }}
              >
                What I Bring to Your Team
              </h3>
              <div className="grid sm:grid-cols-2 gap-4 mb-6">
                {[
                  {
                    icon: "🚀",
                    title: "Organic Growth Engine",
                    desc: "Drive measurable organic traffic, keyword rankings, and leads through proven SEO strategies.",
                    color: "#00b4d8",
                  },
                  {
                    icon: "🤖",
                    title: "Future-Proof AI SEO",
                    desc: "AEO/GEO strategies to position your brand prominently in AI-powered search results.",
                    color: "#90e0ef",
                  },
                  {
                    icon: "🔧",
                    title: "Technical Excellence",
                    desc: "Deep technical SEO auditing, Core Web Vitals optimization, and site health improvement.",
                    color: "#1a6cb8",
                  },
                  {
                    icon: "📊",
                    title: "Data-Driven Insights",
                    desc: "Comprehensive analytics, reporting, and actionable insights to inform SEO decisions.",
                    color: "#f4a823",
                  },
                  {
                    icon: "🌍",
                    title: "International Scale",
                    desc: "Experience scaling SEO strategies across international markets and multilingual sites.",
                    color: "#00b4d8",
                  },
                  {
                    icon: "⚡",
                    title: "AI-Powered Efficiency",
                    desc: "Leveraging ChatGPT, Gemini, and Claude to accelerate research and content workflows.",
                    color: "#90e0ef",
                  },
                ].map((item) => (
                  <div
                    key={item.title}
                    className="p-4 rounded-xl transition-all duration-200 hover:translate-y-[-2px]"
                    style={{
                      background: `${item.color}08`,
                      border: `1px solid ${item.color}20`,
                    }}
                  >
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xl">{item.icon}</span>
                      <span
                        className="text-sm font-semibold"
                        style={{ color: item.color }}
                      >
                        {item.title}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed" style={{ color: "#8ba3c8" }}>
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>

              {/* CTA bottom */}
              <div
                className="p-4 rounded-xl text-center"
                style={{
                  background: "linear-gradient(135deg, rgba(15, 76, 129, 0.2), rgba(0, 180, 216, 0.1))",
                  border: "1px solid rgba(0, 180, 216, 0.2)",
                }}
              >
                <p className="text-sm mb-3" style={{ color: "#c8d8f0" }}>
                  Looking to scale your organic presence and dominate search rankings?
                </p>
                <a
                  href="https://www.linkedin.com/in/senpagapandian/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline"
                  style={{ display: "inline-flex" }}
                >
                  <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                  Let&apos;s Start a Conversation
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
