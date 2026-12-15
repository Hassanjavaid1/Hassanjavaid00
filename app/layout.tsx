import type { Metadata } from "next";
import { JetBrains_Mono, Newsreader, Plus_Jakarta_Sans } from "next/font/google";
import { profile } from "../data/portfolio";
import "./globals.css";

const newsreader = Newsreader({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-serif",
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://hassanjavaid.vercel.app"),
  title: `${profile.name} — ${profile.role}`,
  description:
    "Hassan Javaid is a full-stack developer based in Karachi building custom React, Next.js, Node.js, and WordPress web experiences.",
  keywords: [
    "Hassan Javaid",
    "Full-stack Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js",
    "TypeScript",
    "WordPress Development",
    "Karachi",
  ],
  authors: [{ name: profile.name, url: "https://github.com/Hassanjavaid1" }],
  openGraph: {
    title: `${profile.name} — ${profile.role}`,
    description:
      "Full-stack web applications, REST APIs, and tailored WordPress development by Hassan Javaid.",
    url: "https://hassanjavaid.vercel.app",
    siteName: profile.name,
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${profile.name} — ${profile.role}`,
    description:
      "Full-stack web applications, REST APIs, and tailored WordPress development by Hassan Javaid.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

// Apply saved theme preference before paint, defaulting to the dark charcoal editorial theme.
const initialTheme = `
  let savedTheme;
  try { savedTheme = localStorage.getItem("hassan-theme"); } catch {}
  const theme = savedTheme === "light" || savedTheme === "dark" ? savedTheme : "dark";
  document.documentElement.dataset.theme = theme;
`;

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${newsreader.variable} ${jakarta.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: initialTheme }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
