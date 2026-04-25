import type { Metadata } from "next";
import "./globals.css";

import { Toaster } from "@/components/ui/sonner";
import { AuthProvider } from "@/context/AuthContext";
import Footer from "@/components/Footer";
export const metadata: Metadata = {
  title: "Aria by Alchorian | ATS Resume Compatibility & Optimization",
  description: "Aria analyzes your resume against job descriptions using Boolean-inspired ATS logic. Get a precise compatibility score, keyword insights, and AI-generated recommendations. Free during beta, no login required.",
  openGraph: {
    title: "Aria by Alchorian | ATS Resume Compatibility & Optimization",
    description: "Analyze your resume against job descriptions, get compatibility scores, keyword matches, and AI-generated alignment insights. Free beta, no login required.",
    type: "website",
    url: "https://ariademo.netlify.app",
    siteName: "Alchorian",
    images: [
      {
        url: "/alchorian.png",
        width: 1200,
        height: 630,
        alt: "Aria ATS Compatibility Score",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Aria by Alchorian | ATS Resume Compatibility & Optimization",
    description: "Analyze your resume against job descriptions, get compatibility scores, keyword insights, and AI-generated alignment recommendations. Free beta, no login required.",
    images: ["./alchorian.png"],
    site: "@Alchorian",
    creator: "@Alchorian",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const GOOGLE_ID = process.env.NEXT_PUBLIC_GOOGLE_ANALYTICS
  return (
    <html lang="en" className="dark">
      <head>
        <link rel="icon" href="/favicon.ico" />
      </head>
      <body
        className={`antialiased bg-linear-to-br from-slate-950/50 to-slate-950 bg-grid-white/[0.02] overflow-x-hidden `}
      >
        <script
  src="https://accounts.google.com/gsi/client"
  async
  defer
/>
        <script async src="https://www.googletagmanager.com/gtag/js?id=G-MW854SZGXZ"></script>
        <script>
          {`

    window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());

  gtag('config', '${GOOGLE_ID}');
  `}
        </script>
        <AuthProvider>
          {children}
        </AuthProvider>
        <Footer />
        <Toaster position="top-right" richColors closeButton />
      </body>
    </html>
  );
}
