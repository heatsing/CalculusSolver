import type { Metadata, Viewport } from "next";
import { SiteScripts } from "@/components/layout/site-scripts";
import "@fontsource-variable/roboto/wght.css";
import "./globals.css";
import { StructuredData } from "@/components/seo/structured-data";
import {
  organizationStructuredData,
  siteUrl,
  websiteStructuredData
} from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Calculus Solver | Step-by-Step Math Problems",
    template: "%s | Calculus Solver"
  },
  description:
    "Solve calculus and algebra problems with clear step-by-step explanations, LaTeX rendering, and interactive graphs.",
  authors: [{ name: "Calculus Solver" }],
  openGraph: {
    title: "Calculus Solver",
    description: "Step-by-step solutions for calculus and algebra problems.",
    url: siteUrl,
    siteName: "Calculus Solver",
    type: "website",
    images: [{ url: `${siteUrl}/og-image.png`, width: 1200, height: 630, alt: "Calculus Solver" }]
  },
  twitter: {
    card: "summary_large_image",
    title: "Calculus Solver",
    description: "Step-by-step solutions for calculus and algebra problems.",
    images: [{ url: `${siteUrl}/og-image.png`, alt: "Calculus Solver" }]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1
    }
  },
  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/apple-touch-icon.png",
    other: [
      {
        rel: "icon",
        type: "image/png",
        sizes: "16x16",
        url: "/favicon-16x16.png"
      },
      {
        rel: "icon",
        type: "image/png",
        sizes: "32x32",
        url: "/favicon-32x32.png"
      },
      {
        rel: "manifest",
        url: "/site.webmanifest"
      }
    ]
  }
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#1E3A5F"
};

export default function RootLayout({
  children
}: Readonly<{ children: React.ReactNode }>): React.JSX.Element {
  return (
    <html lang="en">
      <head>
        <StructuredData data={websiteStructuredData()} />
        <StructuredData data={organizationStructuredData()} />
      </head>
      <body className="min-h-screen bg-background font-sans text-heading antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-button focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        {children}
        <SiteScripts />
      </body>
    </html>
  );
}
