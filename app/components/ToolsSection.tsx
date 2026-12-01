"use client";

import ToolLogo from "./ToolLogo";

const toolCategories = [
  {
    name: "SEO & Analytics",
    icon: "📊",
    color: "#00b4d8",
    tools: [
      "Google Analytics 4 (GA4)",
      "Google Search Console",
      "Semrush",
      "Ahrefs",
      "Moz",
      "Screaming Frog",
      "Sitebulb",
      "GTmetrix",
      "PageSpeed Insights",
      "Rank Math",
      "Yoast SEO",
      "SE Ranking",
      "Ubersuggest",
    ],
  },
  {
    name: "AI Tools",
    icon: "🤖",
    color: "#90e0ef",
    tools: [
      "ChatGPT",
      "Google Gemini",
      "Claude AI",
      "Perplexity AI",
      "Bing Chat",
      "Copy.ai",
      "Surfer SEO",
      "Frase.io",
      "MarketMuse",
    ],
  },
  {
    name: "Content & Social",
    icon: "✍️",
    color: "#f4a823",
    tools: [
      "Medium",
      "LinkedIn",
      "Reddit",
      "WordPress",
      "Canva",
      "BuzzSumo",
      "Hunter.io",
      "HARO",
      "PitchBox",
    ],
  },
  {
    name: "Technical & Dev",
    icon: "⚙️",
    color: "#1a6cb8",
    tools: [
      "Google Tag Manager",
      "Schema Markup Generator",
      "XML Sitemap Tools",
      "Cloudflare",
      "Hotjar",
      "Looker Studio",
      "BigQuery",
      "DeepCrawl",
      "OnCrawl",
    ],
  },
];

const primaryTools = [
  { name: "GA4", level: "Expert", color: "#f4a823" },
  { name: "Google Search Console", level: "Expert", color: "#f4a823" },
  { name: "Semrush", level: "Expert", color: "#00b4d8" },
  { name: "Ahrefs", level: "Expert", color: "#00b4d8" },
  { name: "Screaming Frog", level: "Advanced", color: "#1a6cb8" },
  { name: "ChatGPT", level: "Advanced", color: "#90e0ef" },
  { name: "Google Gemini", level: "Advanced", color: "#90e0ef" },
  { name: "Claude AI", level: "Advanced", color: "#90e0ef" },
  { name: "Rank Math", level: "Expert", color: "#00b4d8" },
  { name: "Schema Markup", level: "Expert", color: "#1a6cb8" },
  { name: "Looker Studio", level: "Advanced", color: "#1a6cb8" },
  { name: "WordPress", level: "Expert", color: "#f4a823" },
];

export default function ToolsSection() {
  return (
    <section id="tools" className="py-24 relative">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          background:
            "radial-gradient(ellipse 60% 40% at 50% 50%, #00b4d8, transparent)",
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
            Tech Stack
          </div>
          <h2 className="section-heading gradient-text-blue">
            Tools &amp; Technologies
          </h2>
          <div className="section-divider mt-4" />
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
          {toolCategories.map((cat) => (
            <div
              key={cat.name}
              className="glass-card rounded-2xl p-5 transition-all duration-300 hover:-translate-y-1"
              style={{
                border: "1px solid rgba(30, 45, 74, 0.8)",
              }}
            >
              {/* Header */}
              <div className="flex items-center gap-2 mb-4">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center"
                  style={{
                    background: `${cat.color}15`,
                    border: `1px solid ${cat.color}30`,
                  }}
                >
                  <span className="text-base">{cat.icon}</span>
                </div>
                <span
                  className="font-semibold text-sm"
                  style={{ color: cat.color }}
                >
                  {cat.name}
                </span>
              </div>

              <div
                className="h-px mb-4"
                style={{
                  background: `linear-gradient(90deg, ${cat.color}40, transparent)`,
                }}
              />

              {/* Tools list with brand logos */}
              <div className="flex flex-wrap gap-2">
                {cat.tools.map((tool) => (
                  <span key={tool} className="tool-badge">
                    <span
                      className="w-5 h-5 rounded flex items-center justify-center flex-shrink-0"
                      style={{ background: "rgba(10, 15, 30, 0.65)" }}
                    >
                      <ToolLogo name={tool} size={14} />
                    </span>
                    <span>{tool}</span>
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Proficiency showcase */}
        <div
          className="mt-10 glass-card rounded-2xl p-6"
          style={{ border: "1px solid rgba(30, 45, 74, 0.8)" }}
        >
          <div className="text-center mb-6">
            <h3 className="font-bold text-lg" style={{ color: "#e8f0ff" }}>
              Primary Tools at a Glance
            </h3>
          </div>
          <div className="flex flex-wrap gap-3 justify-center">
            {primaryTools.map((tool) => (
              <div
                key={tool.name}
                className="flex items-center gap-2.5 px-3.5 py-2 rounded-full transition-all duration-200 hover:-translate-y-0.5"
                style={{
                  background: `${tool.color}10`,
                  border: `1px solid ${tool.color}30`,
                }}
              >
                <div
                  className="w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0"
                  style={{
                    background: "rgba(10, 15, 30, 0.8)",
                    border: `1px solid ${tool.color}40`,
                  }}
                >
                  <ToolLogo name={tool.name} size={16} />
                </div>
                <span className="text-sm font-medium" style={{ color: "#e8f0ff" }}>
                  {tool.name}
                </span>
                <span
                  className="text-xs font-medium"
                  style={{ color: tool.color, opacity: 0.9 }}
                >
                  · {tool.level}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
