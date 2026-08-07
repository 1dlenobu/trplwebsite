import type { Metadata, Viewport } from "next";
import { Inter, Poppins } from "next/font/google";

// Providers — created in tasks 5.3 and 5.5
import ThemeProvider from "@/components/providers/ThemeProvider";
import AnimationProvider from "@/components/providers/AnimationProvider";

import "./globals.css";

// ── Fonts ─────────────────────────────────────────────────────────────────────
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

// ── Metadata ──────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  title: {
    default: "Website Prodi TRPL",
    template: "%s | Prodi TRPL",
  },
  description:
    "Website resmi Program Studi Teknik Rekayasa Perangkat Lunak (TRPL) — informasi akademik, berita, profil dosen, dan portofolio mahasiswa.",
  keywords: [
    "TRPL",
    "Teknik Rekayasa Perangkat Lunak",
    "Program Studi",
    "Software Engineering",
  ],
  authors: [{ name: "Prodi TRPL" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://trpl.kampus.ac.id",
    siteName: "Prodi TRPL",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
};

// ── Root Layout ───────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${poppins.variable}`}
      suppressHydrationWarning
    >
      <body className="min-h-screen bg-white font-sans antialiased dark:bg-neutral-950">
        <ThemeProvider>
          <AnimationProvider>{children}</AnimationProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
