// app/aria/head.tsx
"use client"
import Script from "next/script";
export default function Head() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Aria by Alchorian",
    url: "https://aria.alchorian.com",
    description: "Aria analyzes your resume against job descriptions using Boolean-inspired ATS logic. Get compatibility scores, keyword insights, and AI-generated recommendations.",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    offers: {
      "@type": "Offer",
      price: "0",
      priceCurrency: "USD",
    },
    featureList: [
      "ATS Compatibility Score",
      "Keyword Match Detection",
      "AI-Generated Alignment Summary",
      "Resume Optimization Engine (Coming Soon)",
    ],
  };

  return (
<Script
  id="json-ld"
  type="application/ld+json"
  dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
/>
  );
}