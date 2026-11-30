"use client";

const experiences = [
  {
    company: "Appstars Applications",
    role: "Senior SEO Analyst",
    period: "2021 – Present",
    duration: "5 Years",
    type: "Full-time",
    location: "Chennai",
    color: "#00b4d8",
    icon: "⭐",
    highlights: [
      "Developed and implemented comprehensive SEO strategies to improve organic visibility, keyword rankings, website traffic, and business impact.",
      "Managed end-to-end SEO activities — Technical, On-Page and Off-Page SEO, keyword research, and competitor analysis.",
      "Conducted comprehensive website audits and partnered with development teams to resolve technical performance issues.",
      "Built content strategies around search intent, semantic relevance, topical authority, and keyword opportunities.",
      "Optimized website architecture, internal linking, metadata, URL structures, and Schema Markup.",
      "Managed backlink acquisition, paid guest-posting, digital PR, and competitor backlink analysis.",
      "Used GA4 and Google Search Console to evaluate organic performance and identify growth opportunities.",
      "Developed AEO and GEO strategies to improve brand visibility across AI-powered search platforms.",
      "Leveraged ChatGPT, Google Gemini, and Claude for SEO research, content planning, and workflow automation.",
      "Monitored AI search visibility, brand mentions, citations, and referral traffic across emerging platforms.",
      "Optimized content for Google AI Overviews, conversational queries, and generative search experiences.",
      "Evaluated algorithm updates, search trends, and competitor movements to refine SEO strategies.",
      "Executed Reddit marketing initiatives to build brand presence, credibility, and engagement.",
      "Developed LinkedIn and Medium content strategies to improve article visibility and search discovery.",
      "Identified and optimized emerging brand-related keywords to establish early search visibility.",
    ],
  },
  {
    company: "Weblogicks",
    role: "SEO Analyst",
    period: "2019 – 2021",
    duration: "2 Years",
    type: "Full-time",
    location: "Chennai",
    color: "#1a6cb8",
    icon: "📈",
    highlights: [
      "Executed On-Page and Off-Page SEO activities to improve website visibility and organic performance.",
      "Conducted keyword research, competitor analysis, and search-volume analysis to identify relevant opportunities.",
      "Optimized website pages, meta titles, meta descriptions, heading tags, URLs, and internal linking structures.",
      "Built backlinks through guest posting, article submissions, blog submissions, and directory listings.",
      "Performed SEO audits to identify crawling, indexing, broken-link, and other optimization issues.",
      "Monitored organic traffic, impressions, and clicks using Google Analytics and Google Search Console.",
      "Analyzed competitor backlink profiles and identified link-building opportunities.",
      "Prepared monthly SEO performance reports and recommended optimization improvements.",
      "Collaborated with content writers and developers to implement SEO recommendations.",
    ],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="py-24 relative">
      {/* Background accent */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, #0f4c81, transparent)",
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
            Career Timeline
          </div>
          <h2 className="section-heading gradient-text-blue">
            Professional Experience
          </h2>
          <div className="section-divider mt-4" />
        </div>

        {/* Timeline */}
        <div className="space-y-10">
          {experiences.map((exp, idx) => (
            <div key={exp.company} className="relative">
              {/* Timeline line (not for last) */}
              {idx < experiences.length - 1 && (
                <div
                  className="absolute left-6 top-16 bottom-0 w-px"
                  style={{
                    background:
                      "linear-gradient(to bottom, rgba(0,180,216,0.3), transparent)",
                  }}
                />
              )}

              <div className="flex gap-6">
                {/* Dot */}
                <div className="flex-shrink-0 mt-5">
                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl"
                    style={{
                      background: `linear-gradient(135deg, ${exp.color}22, ${exp.color}44)`,
                      border: `2px solid ${exp.color}44`,
                      boxShadow: `0 0 20px ${exp.color}20`,
                    }}
                  >
                    {exp.icon}
                  </div>
                </div>

                {/* Card */}
                <div
                  className="flex-1 glass-card rounded-2xl overflow-hidden transition-all duration-300"
                  style={{
                    border: `1px solid rgba(30, 45, 74, 0.8)`,
                  }}
                >
                  {/* Header */}
                  <div
                    className="p-6 pb-5"
                    style={{
                      borderBottom: "1px solid rgba(30, 45, 74, 0.6)",
                      background: `linear-gradient(135deg, ${exp.color}08, transparent)`,
                    }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <h3
                          className="text-xl font-bold"
                          style={{ color: "#e8f0ff" }}
                        >
                          {exp.role}
                        </h3>
                        <div
                          className="text-base font-semibold mt-0.5"
                          style={{ color: exp.color }}
                        >
                          {exp.company}
                        </div>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <span
                          className="px-3 py-1 rounded-full text-xs font-semibold"
                          style={{
                            background: `${exp.color}20`,
                            color: exp.color,
                            border: `1px solid ${exp.color}40`,
                          }}
                        >
                          {exp.period}
                        </span>
                        <span
                          className="px-3 py-1 rounded-full text-xs font-semibold"
                          style={{
                            background: "rgba(244, 168, 35, 0.15)",
                            color: "#f4a823",
                            border: "1px solid rgba(244, 168, 35, 0.3)",
                          }}
                        >
                          {exp.duration}
                        </span>
                        <span
                          className="px-3 py-1 rounded-full text-xs font-medium"
                          style={{
                            background: "rgba(30, 45, 74, 0.6)",
                            color: "#8ba3c8",
                            border: "1px solid rgba(30, 45, 74, 0.8)",
                          }}
                        >
                          📍 {exp.location}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Responsibilities */}
                  <div className="p-6">
                    <h4
                      className="text-xs font-semibold uppercase tracking-widest mb-4"
                      style={{ color: "#8ba3c8" }}
                    >
                      Key Responsibilities
                    </h4>
                    <ul className="space-y-2.5">
                      {exp.highlights.map((item, i) => (
                        <li key={i} className="flex items-start gap-3">
                          <div
                            className="timeline-dot mt-1.5"
                            style={{
                              background: `linear-gradient(135deg, ${exp.color}, ${exp.color}99)`,
                              border: `2px solid ${exp.color}44`,
                              boxShadow: `0 0 8px ${exp.color}40`,
                            }}
                          />
                          <span
                            className="text-sm leading-relaxed"
                            style={{ color: "#b0c4de" }}
                          >
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
