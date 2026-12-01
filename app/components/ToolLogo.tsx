"use client";

import { useId, type ReactNode } from "react";

interface ToolLogoProps {
  name: string;
  size?: number;
}

/** Renders a crisp brand-matched SVG logo mark for SEO, AI, Content, and Tech tools. */
export default function ToolLogo({ name, size = 16 }: ToolLogoProps) {
  const uid = useId();
  const key = name.toLowerCase();

  const wrap = (viewBox: string, children: ReactNode) => (
    <svg
      width={size}
      height={size}
      viewBox={viewBox}
      fill="none"
      aria-hidden="true"
      className="flex-shrink-0"
    >
      {children}
    </svg>
  );

  // Google Analytics 4 (GA4)
  if (key.includes("analytics") || key === "ga4") {
    return wrap("0 0 24 24", <>
      <rect x="15.5" y="3" width="4.5" height="18" rx="2.25" fill="#F9AB00" />
      <rect x="9.5" y="9.5" width="4.5" height="11.5" rx="2.25" fill="#E37400" />
      <circle cx="5.75" cy="18.75" r="2.25" fill="#E37400" />
    </>);
  }

  // Google Search Console
  if (key.includes("search console")) {
    return wrap("0 0 24 24", <>
      <rect x="3" y="4" width="18" height="16" rx="3" stroke="#4285F4" strokeWidth="2" />
      <path d="M7 15v-3M11 15V9M15 15v-4" stroke="#34A853" strokeWidth="2" strokeLinecap="round" />
      <circle cx="17.5" cy="8.5" r="2.2" stroke="#FBBC05" strokeWidth="1.8" />
    </>);
  }

  // Semrush
  if (key.includes("semrush")) {
    return wrap("0 0 24 24", <>
      <path
        d="M19.5 11.2c0 4.3-3.4 7.8-7.7 7.8-3.5 0-6.5-2.3-7.4-5.5 2 .9 4.5.3 5.7-1.4-2.1 0-3.8-1.4-4.2-3.4 1.6.5 3.3.1 4.4-1-1.9-.6-3.1-2.4-2.9-4.4 2.4 1.7 5.2 2.2 7.8 1.3 2.5 1.1 4.3 3.6 4.3 6.6z"
        fill="#FF642D"
      />
      <circle cx="15.2" cy="10.2" r="1.5" fill="#0A0F1E" />
    </>);
  }

  // Ahrefs
  if (key.includes("ahrefs")) {
    return wrap("0 0 24 24", <>
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#1A6CF6" />
      <path
        d="M15.4 16.8h-2.1v-1.1c-.6.8-1.5 1.3-2.6 1.3-1.9 0-3.2-1.3-3.2-3.1 0-1.9 1.4-3.1 3.5-3.1h2.2v-.4c0-1-.7-1.6-1.8-1.6-.9 0-1.6.3-2.2.9l-1-1.5c.9-.8 2-1.3 3.5-1.3 2.3 0 3.7 1.2 3.7 3.4v6.5zm-2.2-3.6v-.9h-1.8c-1.1 0-1.7.5-1.7 1.3 0 .8.6 1.3 1.5 1.3 1.1 0 2-.7 2-1.7z"
        fill="#FFFFFF"
      />
      <circle cx="17.2" cy="7.2" r="1.5" fill="#FF8800" />
    </>);
  }

  // Moz
  if (key === "moz") {
    return wrap("0 0 24 24", <>
      <rect x="2" y="4" width="20" height="16" rx="4" fill="#39C3F1" />
      <path
        d="M6.5 16V8h2.2l3.3 4.6L15.3 8h2.2v8h-2v-4.7l-3.1 4.2h-.8L8.5 11.3V16h-2z"
        fill="#0A0F1E"
      />
    </>);
  }

  // Screaming Frog
  if (key.includes("screaming frog")) {
    return wrap("0 0 24 24", <>
      <circle cx="12" cy="13" r="8" fill="#6AB023" />
      <circle cx="8.5" cy="7.5" r="2.5" fill="#8CD43D" />
      <circle cx="15.5" cy="7.5" r="2.5" fill="#8CD43D" />
      <circle cx="8.5" cy="7.5" r="1.1" fill="#0A0F1E" />
      <circle cx="15.5" cy="7.5" r="1.1" fill="#0A0F1E" />
      <path d="M8.5 14.5c1.2 1.2 5.8 1.2 7 0" stroke="#0A0F1E" strokeWidth="1.6" strokeLinecap="round" />
    </>);
  }

  // Sitebulb
  if (key.includes("sitebulb")) {
    return wrap("0 0 24 24", <>
      <path
        d="M12 3a6.5 6.5 0 00-4 11.6c.7.6 1.2 1.4 1.3 2.4h5.4c.1-1 .6-1.8 1.3-2.4A6.5 6.5 0 0012 3z"
        fill="#F59E0B"
      />
      <rect x="9.5" y="18.5" width="5" height="2.2" rx="1.1" fill="#FDE68A" />
      <circle cx="12" cy="9.5" r="2" fill="#0A0F1E" />
    </>);
  }

  // GTmetrix
  if (key.includes("gtmetrix")) {
    return wrap("0 0 24 24", <>
      <path d="M4.5 16.5a8.5 8.5 0 1115 0" stroke="#3B82F6" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M12 14l4.5-4.5" stroke="#00B4D8" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="12" cy="14" r="2" fill="#F4A823" />
    </>);
  }

  // PageSpeed Insights
  if (key.includes("pagespeed")) {
    return wrap("0 0 24 24", <>
      <circle cx="12" cy="12" r="9" stroke="#34A853" strokeWidth="2.2" strokeDasharray="38 18" />
      <path d="M12 12l4-4" stroke="#4285F4" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="12" cy="12" r="2" fill="#FBBC05" />
    </>);
  }

  // Rank Math
  if (key.includes("rank math")) {
    return wrap("0 0 24 24", <>
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#7C3AED" />
      <path d="M6.5 16v-3M10.5 16v-5.5M14.5 16V8M17.5 16V6" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
    </>);
  }

  // Yoast SEO
  if (key.includes("yoast")) {
    return wrap("0 0 24 24", <>
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#A4286A" />
      <path d="M8 7l4 6.5L16 7M12 13.5V18" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="17.5" cy="17.5" r="2" fill="#77B227" />
    </>);
  }

  // SE Ranking
  if (key.includes("se ranking")) {
    return wrap("0 0 24 24", <>
      <rect x="2" y="2" width="20" height="20" rx="5" fill="#1E88E5" />
      <path d="M7 15.5l3.5-3.5 2.5 2.5L17 9.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M14 9.5h3v3" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>);
  }

  // Ubersuggest
  if (key.includes("ubersuggest")) {
    return wrap("0 0 24 24", <>
      <circle cx="12" cy="12" r="9.5" fill="#FF6B00" />
      <path d="M8.5 8v5a3.5 3.5 0 007 0V8" stroke="#FFFFFF" strokeWidth="2.4" strokeLinecap="round" />
    </>);
  }

  // ChatGPT
  if (key.includes("chatgpt")) {
    return wrap("0 0 24 24", <>
      <circle cx="12" cy="12" r="9.5" fill="#10A37F" />
      <path
        d="M12 6.5l4.2 2.4v4.8L12 16.1l-4.2-2.4V8.9L12 6.5z"
        stroke="#FFFFFF"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="11.3" r="1.6" fill="#FFFFFF" />
    </>);
  }

  // Google Gemini
  if (key.includes("gemini")) {
    const gradId = `geminiGrad-${uid}`;
    return wrap("0 0 24 24", <>
      <defs>
        <linearGradient id={gradId} x1="3" y1="3" x2="21" y2="21" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#4285F4" />
          <stop offset="55%" stopColor="#9B72CB" />
          <stop offset="100%" stopColor="#D96570" />
        </linearGradient>
      </defs>
      <path
        d="M12 2.5c.8 5.2 4.3 8.7 9.5 9.5-5.2.8-8.7 4.3-9.5 9.5-.8-5.2-4.3-8.7-9.5-9.5 5.2-.8 8.7-4.3 9.5-9.5z"
        fill={`url(#${gradId})`}
      />
    </>);
  }

  // Claude AI
  if (key.includes("claude")) {
    return wrap("0 0 24 24", <>
      <path
        d="M12 3v18M4.2 7.5l15.6 9M19.8 7.5l-15.6 9M3 12h18"
        stroke="#D97757"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2.2" fill="#F4A283" />
    </>);
  }

  // Perplexity AI
  if (key.includes("perplexity")) {
    return wrap("0 0 24 24", <>
      <path
        d="M12 3v18M5.5 6.5L12 12l6.5-5.5M5.5 17.5L12 12l6.5 5.5"
        stroke="#20B2AA"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="6" y="7" width="12" height="10" rx="1.5" stroke="#20B2AA" strokeWidth="1.4" />
    </>);
  }

  // Bing Chat
  if (key.includes("bing")) {
    return wrap("0 0 24 24", <>
      <path d="M6 3l4 1.6v11l5.5-3.2-2.7-1.3L11.5 8l7.5 2.7v3.8L10 20.5 6 18.2V3z" fill="#00A4EF" />
    </>);
  }

  // Copy.ai
  if (key.includes("copy.ai")) {
    return wrap("0 0 24 24", <>
      <rect x="3" y="3" width="18" height="18" rx="5" fill="#14B8A6" />
      <path d="M15.2 9.2a4 4 0 100 5.6" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx="16.2" cy="12" r="1.3" fill="#FDE047" />
    </>);
  }

  // Surfer SEO
  if (key.includes("surfer")) {
    return wrap("0 0 24 24", <>
      <circle cx="12" cy="12" r="9.5" fill="#FF5A36" />
      <path d="M5.5 14c2.2-3 4.5-3 6.5 0s4.3 3 6.5 0" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M6.5 10.5c1.8-2 3.8-2 5.5 0s3.7 2 5.5 0" stroke="#FFE4DB" strokeWidth="1.6" strokeLinecap="round" />
    </>);
  }

  // Frase.io
  if (key.includes("frase")) {
    return wrap("0 0 24 24", <>
      <rect x="3" y="3" width="18" height="18" rx="5" fill="#6366F1" />
      <path d="M8.5 17V7h7.5M8.5 12h5.5" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </>);
  }

  // MarketMuse
  if (key.includes("marketmuse")) {
    return wrap("0 0 24 24", <>
      <circle cx="12" cy="12" r="9" stroke="#8B5CF6" strokeWidth="2" />
      <path d="M7.5 15V9l4.5 4 4.5-4v6" stroke="#C4B5FD" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </>);
  }

  // Medium
  if (key === "medium") {
    return wrap("0 0 24 24", <>
      <circle cx="7" cy="12" r="4.5" fill="#E8F0FF" />
      <ellipse cx="14.5" cy="12" rx="2.3" ry="4.2" fill="#E8F0FF" />
      <ellipse cx="19" cy="12" rx="1" ry="3.6" fill="#E8F0FF" />
    </>);
  }

  // LinkedIn
  if (key === "linkedin") {
    return wrap("0 0 24 24", <>
      <rect x="2" y="2" width="20" height="20" rx="4" fill="#0A66C2" />
      <path
        d="M7.5 10v7M7.5 7.2v.3M11.5 17v-4.2c0-1.6 1-2.5 2.3-2.5 1.2 0 2.2.8 2.2 2.5V17"
        stroke="#FFFFFF"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
    </>);
  }

  // Reddit
  if (key === "reddit") {
    return wrap("0 0 24 24", <>
      <circle cx="12" cy="12" r="9.5" fill="#FF4500" />
      <ellipse cx="12" cy="13.5" rx="5.5" ry="4" fill="#FFFFFF" />
      <circle cx="9.8" cy="13" r="1" fill="#FF4500" />
      <circle cx="14.2" cy="13" r="1" fill="#FF4500" />
      <path d="M12 9.5l1.5-3.2 2.5.6" stroke="#FFFFFF" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
    </>);
  }

  // WordPress
  if (key.includes("wordpress")) {
    return wrap("0 0 24 24", <>
      <circle cx="12" cy="12" r="9.5" fill="#21759B" />
      <path
        d="M6.3 8.5l3.2 8.2 2.5-6.4 2.5 6.4 3.2-8.2"
        stroke="#FFFFFF"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </>);
  }

  // Canva
  if (key === "canva") {
    const gradId = `canvaGrad-${uid}`;
    return wrap("0 0 24 24", <>
      <defs>
        <linearGradient id={gradId} x1="2" y1="2" x2="22" y2="22" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#00C4CC" />
          <stop offset="100%" stopColor="#7D2AE8" />
        </linearGradient>
      </defs>
      <circle cx="12" cy="12" r="9.5" fill={`url(#${gradId})`} />
      <path d="M15 9.2a4 4 0 100 5.6" stroke="#FFFFFF" strokeWidth="2.3" strokeLinecap="round" />
    </>);
  }

  // BuzzSumo
  if (key.includes("buzzsumo")) {
    return wrap("0 0 24 24", <>
      <circle cx="12" cy="12" r="9" fill="#2563EB" />
      <path d="M6.5 13h2.2l1.8-4 2.6 6 1.9-3.5 2.5 1.5" stroke="#FFFFFF" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
    </>);
  }

  // Hunter.io
  if (key.includes("hunter")) {
    return wrap("0 0 24 24", <>
      <circle cx="12" cy="12" r="8" stroke="#FA5320" strokeWidth="2" />
      <circle cx="12" cy="12" r="3.5" fill="#FA5320" />
      <path d="M12 2v3M12 19v3M2 12h3M19 12h3" stroke="#FA5320" strokeWidth="2" strokeLinecap="round" />
    </>);
  }

  // HARO
  if (key === "haro") {
    return wrap("0 0 24 24", <>
      <path d="M4 10v4h3.5l5.5 4V6L7.5 10H4z" fill="#F4A823" />
      <path d="M16.5 8.5a5 5 0 010 7M19 6.5a8 8 0 010 11" stroke="#F4A823" strokeWidth="1.8" strokeLinecap="round" />
    </>);
  }

  // PitchBox
  if (key.includes("pitchbox")) {
    return wrap("0 0 24 24", <>
      <path d="M3 11.5L20 4l-4.5 16-4.5-5.5L3 11.5z" fill="#38BDF8" />
      <path d="M20 4l-9 10.5" stroke="#0A0F1E" strokeWidth="1.5" />
    </>);
  }

  // Google Tag Manager
  if (key.includes("tag manager")) {
    return wrap("0 0 24 24", <>
      <path d="M12 4L4 12l8 8 8-8-8-8z" stroke="#4285F4" strokeWidth="2.2" strokeLinejoin="round" />
      <path d="M12 8.5L8.5 12 12 15.5 15.5 12 12 8.5z" fill="#8AB4F8" />
    </>);
  }

  // Schema Markup
  if (key.includes("schema")) {
    return wrap("0 0 24 24", <>
      <path
        d="M8.5 5C6.5 5 6 6.2 6 8v2.2c0 1.1-.8 1.8-1.8 1.8 1 0 1.8.7 1.8 1.8V16c0 1.8.5 3 2.5 3M15.5 5c2 0 2.5 1.2 2.5 3v2.2c0 1.1.8 1.8 1.8 1.8-1 0-1.8.7-1.8 1.8V16c0 1.8-.5 3-2.5 3"
        stroke="#00B4D8"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="12" cy="12" r="2" fill="#F4A823" />
    </>);
  }

  // XML Sitemap Tools
  if (key.includes("xml") || key.includes("sitemap")) {
    return wrap("0 0 24 24", <>
      <rect x="9.5" y="3" width="5" height="4" rx="1" fill="#38BDF8" />
      <rect x="3" y="16" width="5" height="4" rx="1" fill="#00B4D8" />
      <rect x="9.5" y="16" width="5" height="4" rx="1" fill="#00B4D8" />
      <rect x="16" y="16" width="5" height="4" rx="1" fill="#00B4D8" />
      <path d="M12 7v4.5M5.5 16v-4.5h13V16M12 11.5V16" stroke="#90E0EF" strokeWidth="1.6" />
    </>);
  }

  // Cloudflare
  if (key.includes("cloudflare")) {
    return wrap("0 0 24 24", <>
      <path
        d="M17.5 17H6.8a3.8 3.8 0 01-.5-7.6A5.2 5.2 0 0116.4 8a4 4 0 011.1 9z"
        fill="#F38020"
      />
      <path d="M18.5 17h1.2a2.5 2.5 0 000-5h-.8" stroke="#FBAE40" strokeWidth="2" strokeLinecap="round" />
    </>);
  }

  // Hotjar
  if (key.includes("hotjar")) {
    return wrap("0 0 24 24", <>
      <path
        d="M13.5 3.5c-4 3-5.5 6-5.5 9 0 2.5 1.8 4.5 4 4.5-1.2-1.5-1-3.4.5-5 1.5 1.4 2.5 3.2 2 5.5 2.5-1 4-3.3 4-6 0-3.2-2-6.2-5-8z"
        fill="#FF3C00"
      />
    </>);
  }

  // Looker Studio
  if (key.includes("looker")) {
    return wrap("0 0 24 24", <>
      <circle cx="14.5" cy="13.5" r="5" stroke="#4285F4" strokeWidth="2.2" />
      <circle cx="9.5" cy="8.5" r="2.8" stroke="#8AB4F8" strokeWidth="2" />
      <circle cx="6.5" cy="14" r="1.8" fill="#669DF6" />
    </>);
  }

  // BigQuery
  if (key.includes("bigquery")) {
    return wrap("0 0 24 24", <>
      <circle cx="11" cy="11" r="6.5" stroke="#669DF6" strokeWidth="2.2" />
      <path d="M8.5 13v-2.5M11 13V8.5M13.5 13v-3.5" stroke="#4285F4" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M16 16l4 4" stroke="#669DF6" strokeWidth="2.4" strokeLinecap="round" />
    </>);
  }

  // DeepCrawl
  if (key.includes("deepcrawl")) {
    return wrap("0 0 24 24", <>
      <circle cx="12" cy="12" r="3" fill="#00B4D8" />
      <circle cx="5.5" cy="6.5" r="1.8" fill="#90E0EF" />
      <circle cx="18.5" cy="6.5" r="1.8" fill="#90E0EF" />
      <circle cx="5.5" cy="17.5" r="1.8" fill="#90E0EF" />
      <circle cx="18.5" cy="17.5" r="1.8" fill="#90E0EF" />
      <path d="M7 7.8l3 2.5M17 7.8l-3 2.5M7 16.2l3-2.5M17 16.2l-3-2.5" stroke="#00B4D8" strokeWidth="1.5" />
    </>);
  }

  // OnCrawl
  if (key.includes("oncrawl")) {
    return wrap("0 0 24 24", <>
      <circle cx="12" cy="12" r="8.5" stroke="#6366F1" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="4.5" stroke="#818CF8" strokeWidth="1.8" />
      <circle cx="12" cy="12" r="1.8" fill="#00B4D8" />
    </>);
  }

  // Fallback generic icon
  return wrap("0 0 24 24", <>
    <circle cx="12" cy="12" r="8" stroke="#00B4D8" strokeWidth="2" />
    <circle cx="12" cy="12" r="3" fill="#00B4D8" />
  </>);
}
