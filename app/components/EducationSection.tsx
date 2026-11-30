"use client";

export default function EducationSection() {
  return (
    <section id="education" className="py-24 relative">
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
            Education
          </div>
          <h2 className="section-heading gradient-text-blue">
            Academic Background
          </h2>
          <div className="section-divider mt-4" />
        </div>

        <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
          {[
            {
              degree: "Bachelor of Engineering",
              institution: "SNS College of Technology",
              year: "2017",
              icon: "🎓",
              color: "#00b4d8",
              desc: "Engineering degree from one of Tamil Nadu's leading technology institutions.",
            },
            {
              degree: "Higher Secondary Education",
              institution: "STC College of Arts and Science",
              year: "2015",
              icon: "📚",
              color: "#1a6cb8",
              desc: "Completed higher secondary education with strong academic foundation.",
            },
          ].map((edu) => (
            <div
              key={edu.institution}
              className="glass-card rounded-2xl p-7 transition-all duration-300 hover:-translate-y-1"
              style={{
                border: "1px solid rgba(30, 45, 74, 0.8)",
                background: `linear-gradient(135deg, ${edu.color}08, rgba(13, 21, 38, 0.9))`,
              }}
            >
              <div className="flex items-start gap-4">
                <div
                  className="w-14 h-14 rounded-xl flex items-center justify-center text-3xl flex-shrink-0"
                  style={{
                    background: `${edu.color}15`,
                    border: `1px solid ${edu.color}30`,
                  }}
                >
                  {edu.icon}
                </div>
                <div className="flex-1">
                  <div
                    className="text-xs font-semibold uppercase tracking-widest mb-1"
                    style={{ color: edu.color }}
                  >
                    {edu.year}
                  </div>
                  <h3
                    className="font-bold text-base leading-tight mb-1"
                    style={{ color: "#e8f0ff" }}
                  >
                    {edu.degree}
                  </h3>
                  <div
                    className="text-sm font-medium mb-3"
                    style={{ color: "#8ba3c8" }}
                  >
                    {edu.institution}
                  </div>
                  <p className="text-xs leading-relaxed" style={{ color: "#6a84a8" }}>
                    {edu.desc}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
