import type { Metadata } from "next";
import { Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { cn } from "cn";

const sans = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const mono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = "https://serjaysite.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),

  title: {
    default: "Serjay Antsibor | Software Developer",
    template: "%s | Serjay Antsibor",
  },

  description:
    "Serjay Antsibor is a software developer building modern web applications with Next.js, React, and TypeScript.",

  applicationName: "Serjay Antsibor Portfolio",

  verification: {
    google: "dLNeTPtdHtonsLWVmHIMMj8JHUfrAywz73mu9c5vrQ0",
  },

  authors: [
    {
      name: "Serjay Antsibor",
      url: siteUrl,
    },
  ],

  creator: "Serjay Antsibor",

  keywords: [
    "Serjay Antsibor",
    "Software Developer",
    "Web Developer",
    "Next.js Developer",
    "React Developer",
    "TypeScript Developer",
    "Full Stack Developer",
    "SaaS Development",
    "Web Applications",
    "Portfolio",
  ],

  alternates: {
    canonical: "/",
  },

  openGraph: {
    type: "website",
    locale: "en_GB",
    url: siteUrl,
    siteName: "Serjay Antsibor",
    title: "Serjay Antsibor | Software Developer",
    description:
      "Explore projects and case studies by Serjay Antsibor. Building modern web applications and digital products.",
    images: [
      {
        url: "/logo.png",
        width: 1200,
        height: 630,
        alt: "Serjay Antsibor — Software Developer",
      },
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },

  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={cn(sans.variable, mono.variable)}
    >
      <body>{children}</body>
    </html>
  );
}
