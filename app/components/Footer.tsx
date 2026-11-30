"use client";

export default function Footer() {
  return (
    <footer
      className="relative py-10"
      style={{
        borderTop: "1px solid rgba(30, 45, 74, 0.6)",
        background: "rgba(8, 12, 24, 0.9)",
      }}
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Logo / name */}
          <div className="flex items-center gap-3">
            <div
              className="w-8 h-8 rounded-lg flex items-center justify-center font-bold text-white text-xs"
              style={{
                background: "linear-gradient(135deg, #0f4c81, #00b4d8)",
              }}
            >
              SN
            </div>
            <div>
              <div
                className="font-semibold text-sm"
                style={{ color: "#e8f0ff" }}
              >
                Senpagapandian N
              </div>
              <div className="text-xs" style={{ color: "#8ba3c8" }}>
                Senior SEO & Digital Marketing Specialist
              </div>
            </div>
          </div>

          {/* Links */}
          <div className="flex items-center gap-6">
            {[
              "#about",
              "#experience",
              "#skills",
              "#tools",
              "#achievements",
              "#contact",
            ].map((href) => (
              <a
                key={href}
                href={href}
                className="nav-link capitalize"
                style={{ fontSize: "0.8rem" }}
              >
                {href.replace("#", "")}
              </a>
            ))}
          </div>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/senpagapandian/"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 px-4 py-2 rounded-full transition-all hover:opacity-80"
            style={{
              background: "rgba(0, 114, 177, 0.15)",
              border: "1px solid rgba(0, 114, 177, 0.3)",
              color: "#90c8f8",
              textDecoration: "none",
              fontSize: "0.85rem",
            }}
          >
            <svg width="14" height="14" fill="currentColor" viewBox="0 0 24 24">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 .771v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LinkedIn
          </a>
        </div>

        {/* <div
          className="mt-8 pt-6 text-center text-xs"
          style={{
            borderTop: "1px solid rgba(30, 45, 74, 0.4)",
            color: "#6a84a8",
          }}
        >
          © {new Date().getFullYear()} Senpagapandian N · Senior SEO &amp; Digital Marketing Specialist · Chennai, India
          <br />
          <span style={{ color: "#4a6080" }}>
            Built with passion for organic growth and search excellence
          </span>
        </div> */}
      </div>
    </footer>
  );
}
