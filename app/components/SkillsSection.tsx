"use client";

const skillGroups = [
  {
    category: "SEO & Digital Marketing",
    icon: "🔍",
    color: "#00b4d8",
    skills: [
      "Technical SEO",
      "On-Page SEO",
      "Off-Page SEO",
      "Enterprise SEO",
      "International SEO",
      "Local SEO",
      "E-commerce SEO",
      "Mobile SEO",
      "Content SEO",
      "Keyword Research",
      "Competitor Analysis",
      "Link Building",
      "Digital PR",
      "Search Intent Optimization",
    ],
  },
  {
    category: "AI Search & Modern SEO",
    icon: "🤖",
    color: "#90e0ef",
    skills: [
      "AEO (Answer Engine Optimization)",
      "GEO (Generative Engine Optimization)",
      "AI Search Optimization",
      "Topical Authority",
      "Google AI Overviews",
      "Generative Search",
      "Conversational SEO",
      "Semantic SEO",
      "ChatGPT Optimization",
      "Perplexity Visibility",
    ],
  },
  {
    category: "Technical & Analytics",
    icon: "⚙️",
    color: "#1a6cb8",
    skills: [
      "Website Audits",
      "Core Web Vitals",
      "Schema Markup / Structured Data",
      "Site Architecture",
      "Internal Linking Strategy",
      "URL Structure Optimization",
      "Crawl & Index Optimization",
      "GA4 (Google Analytics 4)",
      "Google Search Console",
      "Performance Reporting",
    ],
  },
  {
    category: "Content & Social Strategy",
    icon: "✍️",
    color: "#f4a823",
    skills: [
      "Content Strategy",
      "Topical Cluster Planning",
      "Reddit Marketing",
      "LinkedIn Content Strategy",
      "Medium Content Publishing",
      "Guest Posting Campaigns",
      "Digital PR",
      "Brand Keyword Optimization",
      "AI-Assisted Content Planning",
    ],
  },
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 relative">
      {/* Background */}
      <div
        className="absolute inset-0 opacity-5 mesh-bg"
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
            Expertise
          </div>
          <h2 className="section-heading gradient-text-blue">
            Core Skills & Expertise
          </h2>
          <div className="section-divider mt-4" />
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillGroups.map((group) => (
            <div
              key={group.category}
              className="glass-card rounded-2xl p-6 transition-all duration-300 hover:shadow-lg group"
              style={{
                border: `1px solid rgba(30, 45, 74, 0.8)`,
              }}
            >
              {/* Card header */}
              <div className="flex items-center gap-3 mb-5">
                <div
                  className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                  style={{
                    background: `${group.color}15`,
                    border: `1px solid ${group.color}30`,
                  }}
                >
                  {group.icon}
                </div>
                <div>
                  <h3
                    className="font-bold text-base"
                    style={{ color: "#e8f0ff" }}
                  >
                    {group.category}
                  </h3>
                  <div
                    className="text-xs"
                    style={{ color: group.color }}
                  >
                    {group.skills.length} skills
                  </div>
                </div>
              </div>

              {/* Divider */}
              <div
                className="h-px mb-5"
                style={{
                  background: `linear-gradient(90deg, ${group.color}40, transparent)`,
                }}
              />

              {/* Skills */}
              <div className="flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="skill-pill"
                    style={{
                      background: `${group.color}10`,
                      border: `1px solid ${group.color}25`,
                      color: group.color === "#f4a823" ? "#f4a823" : group.color,
                    }}
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Key competency bars */}
        <div
          className="mt-12 glass-card rounded-2xl p-8"
          style={{ border: "1px solid rgba(30, 45, 74, 0.8)" }}
        >
          <h3
            className="font-bold text-lg mb-6"
            style={{ color: "#e8f0ff" }}
          >
            Competency Levels
          </h3>
          <div className="grid sm:grid-cols-2 gap-5">
            {[
              { skill: "Technical SEO & Audits", level: 95 },
              { skill: "On-Page & Content SEO", level: 95 },
              { skill: "AI Search (AEO / GEO)", level: 90 },
              { skill: "Link Building & Digital PR", level: 88 },
              { skill: "Keyword Research & Strategy", level: 95 },
              { skill: "GA4 & Search Console", level: 90 },
              { skill: "International & Enterprise SEO", level: 85 },
              { skill: "AI Tools (ChatGPT / Gemini)", level: 88 },
            ].map((item) => (
              <div key={item.skill}>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm" style={{ color: "#c8d8f0" }}>
                    {item.skill}
                  </span>
                  <span
                    className="text-xs font-bold"
                    style={{ color: "#00b4d8" }}
                  >
                    {item.level}%
                  </span>
                </div>
                <div className="progress-bar">
                  <div
                    className="progress-fill"
                    style={{ width: `${item.level}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
