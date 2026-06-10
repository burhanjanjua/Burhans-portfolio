import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";
import { ThemeProvider } from "./provider";

/** Google Inter font, latin subset only for smaller bundle. */
const inter = Inter({ subsets: ["latin"] });

/** Base URL for canonical links, Open Graph, and absolute asset URLs. */
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

/** SEO and social sharing: title, description, Open Graph, Twitter cards, icons, robots. */
export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Burhan Janjua's Portfolio",
    template: "%s | Burhan Janjua",
  },
  description:
    "Burhan Janjua is a Full-Stack Developer in Manchester with 4+ years of experience building scalable systems, APIs, cloud deployments, automation, and data-driven applications.",
  keywords: [
    "Burhan Janjua",
    "portfolio",
    "Full-Stack Developer",
    "Python",
    "Node.js",
    "Laravel",
    "ASP.NET Core",
    "React",
    "Vue.js",
    "AWS",
    "Azure",
    "API development",
    "automation",
    "data processing",
    "frontend developer",
    "backend developer",
  ],
  authors: [
    {
      name: "Burhan Janjua",
    },
  ],
  creator: "Burhan Janjua",
  publisher: "Burhan Janjua",
  formatDetection: {
    email: true,
    address: false,
    telephone: false,
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "Burhan Janjua's Portfolio",
    title: "Burhan Janjua's Portfolio",
    description:
      "Full-Stack Developer with 4+ years of experience in scalable systems, APIs, cloud environments, automation, and data-driven applications.",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "Burhan Janjua's Portfolio",
    description:
      "Full-Stack Developer in Manchester building scalable systems, APIs, cloud deployments, automation, and data-driven applications.",
  },
  icons: {
    icon: [{ url: "/favicon.ico", sizes: "any" }],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={inter.className}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
