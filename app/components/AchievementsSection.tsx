"use client";

const achievements = [
  {
    icon: "🏆",
    title: "Keyword Rankings – Page 3 to Page 1",
    desc: "Elevated targeted keyword rankings from page three to page one through strategic SEO and content optimization, dramatically increasing organic CTR and traffic.",
    color: "#f4a823",
    tag: "SEO Victory",
  },
  {
    icon: "🌍",
    title: "International Market Expansion",
    desc: "Successfully expanded organic search visibility across international markets through robust international SEO strategies, multilingual architecture, and hreflang implementation.",
    color: "#00b4d8",
    tag: "Global Reach",
  },
  {
    icon: "📈",
    title: "Organic Traffic Growth",
    desc: "Consistently increased organic traffic through targeted keyword strategies, content improvements, technical SEO optimizations, and ongoing performance monitoring.",
    color: "#90e0ef",
    tag: "Traffic Growth",
  },
  {
    icon: "🤖",
    title: "AI Search & AEO Leadership",
    desc: "Pioneered AEO and GEO strategies to establish brand visibility across AI-powered platforms including Google AI Overviews, ChatGPT, Gemini, and Perplexity.",
    color: "#1a6cb8",
    tag: "AI Innovation",
  },
  {
    icon: "💰",
    title: "Organic Lead Generation",
    desc: "Delivered qualified organic leads through search-focused content campaigns and conversion-optimized SEO strategies aligned with business goals.",
    color: "#f4a823",
    tag: "Business Impact",
  },
  {
    icon: "🔗",
    title: "Strategic Link Building",
    desc: "Built high-authority backlink profiles through guest posting, digital PR, link exchanges, and competitor backlink analysis to strengthen domain authority.",
    color: "#00b4d8",
    tag: "Authority Building",
  },
  {
    icon: "🎯",
    title: "Reddit & Social SEO",
    desc: "Executed innovative Reddit marketing and LinkedIn content strategies to amplify brand presence, credibility, and organic discovery within key communities.",
    color: "#90e0ef",
    tag: "Social SEO",
  },
  {
    icon: "⚡",
    title: "AI-Powered SEO Automation",
    desc: "Leveraged ChatGPT, Google Gemini, and Claude to automate SEO research workflows, content planning, competitor intelligence, and performance insights.",
    color: "#1a6cb8",
    tag: "Automation",
  },
];

export default function AchievementsSection() {
  return (
    <section id="achievements" className="py-24 relative">
      <div
        className="absolute inset-0 opacity-5 mesh-bg"
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        {/* Section header */}
        <div className="text-center mb-16">
          <div
            className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-widest mb-4"
            style={{
              background: "rgba(244, 168, 35, 0.1)",
              border: "1px solid rgba(244, 168, 35, 0.3)",
              color: "#f4a823",
            }}
          >
            Achievements
          </div>
          <h2 className="section-heading gradient-text-blue">
            Key Achievements
          </h2>
          <div className="section-divider mt-4" />
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {achievements.map((item) => (
            <div
              key={item.title}
              className="achievement-card"
            >
              {/* Tag */}
              <div className="flex items-center justify-between mb-4">
                <span
                  className="text-xs font-semibold px-2.5 py-1 rounded-full"
                  style={{
                    background: `${item.color}15`,
                    color: item.color,
                    border: `1px solid ${item.color}30`,
                  }}
                >
                  {item.tag}
                </span>
                <span className="text-2xl">{item.icon}</span>
              </div>

              <h3
                className="font-bold text-sm mb-2.5 leading-snug"
                style={{ color: "#e8f0ff" }}
              >
                {item.title}
              </h3>

              <p
                className="text-xs leading-relaxed"
                style={{ color: "#8ba3c8" }}
              >
                {item.desc}
              </p>

              <div
                className="mt-4 h-0.5 rounded-full"
                style={{
                  background: `linear-gradient(90deg, ${item.color}50, transparent)`,
                }}
              />
            </div>
          ))}
        </div>

        {/* Summary stats */}
        <div
          className="mt-14 grid sm:grid-cols-4 gap-5"
        >
          {[
            { number: "7+", label: "Years of SEO Expertise", icon: "🏅", color: "#f4a823" },
            { number: "50+", label: "SEO Tools Mastered", icon: "🛠️", color: "#00b4d8" },
            { number: "2", label: "Major Employers", icon: "🏢", color: "#90e0ef" },
            { number: "∞", label: "Organic Growth Impact", icon: "📊", color: "#1a6cb8" },
          ].map((stat) => (
            <div
              key={stat.label}
              className="glass-card rounded-2xl p-6 text-center transition-all duration-300 hover:-translate-y-1"
              style={{
                border: `1px solid ${stat.color}25`,
                boxShadow: `0 0 20px ${stat.color}08`,
              }}
            >
              <div className="text-3xl mb-2">{stat.icon}</div>
              <div className="stat-number">{stat.number}</div>
              <div
                className="text-xs mt-2 font-medium"
                style={{ color: "#8ba3c8" }}
              >
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
