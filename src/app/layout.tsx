import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { PERSON_SCHEMA, WEBSITE_SCHEMA, PORTFOLIO_WORKS_SCHEMA } from "@/lib/seo-schema";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800", "900"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://ns-kishor.me"),
  title: {
    default: "NS Kishor (Kishor Biswas) | UI/UX Designer & Creative Professional",
    template: "%s | NS Kishor (Kishor Biswas)",
  },
  description:
    "Meet Kishor Biswas (কিশোর বিশ্বাস), also known as NS Kishor, a UI/UX Designer, Frontend Developer, and CDO & Co-Founder of Etarnity Global Innovation (EGI) from Bangladesh. Explore his professional portfolio, projects, design expertise, and creative journey.",
  keywords: [
    "NS Kishor",
    "ns kishor",
    "Kishor Biswas",
    "kishor biswas",
    "কিশোর বিশ্বাস",
    "NS Kishor Portfolio",
    "Kishor Biswas Portfolio",
    "NS Kishor UI UX Designer",
    "UI/UX Designer Bangladesh",
    "UI/UX Designer in Bangladesh",
    "Professional UI/UX Designer",
    "Web Designer Bangladesh",
    "Product Designer Bangladesh",
    "Creative Professional Bangladesh",
    "Digital Product Designer",
    "Frontend Developer Bangladesh",
    "UI/UX Designer Khulna",
    "Figma UI UX Designer",
    "Design System Designer",
    "Etarnity Global Innovation",
  ],
  authors: [{ name: "Kishor Biswas (NS Kishor)", url: "https://ns-kishor.me" }],
  creator: "NS Kishor (Kishor Biswas)",
  publisher: "NS Kishor",
  alternates: {
    canonical: "/",
    languages: {
      "en-US": "/",
      "bn-BD": "/",
    },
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
  openGraph: {
    type: "website",
    locale: "en_US",
    alternateLocale: ["bn_BD"],
    url: "https://ns-kishor.me",
    siteName: "NS Kishor — Kishor Biswas",
    title: "NS Kishor (Kishor Biswas) | UI/UX Designer & Creative Professional",
    description:
      "Official portfolio of NS Kishor (Kishor Biswas / কিশোর বিশ্বাস) — UI/UX Designer, Frontend Developer, and CDO & Co-Founder of Etarnity Global Innovation from Khulna, Bangladesh.",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "NS Kishor (Kishor Biswas) — UI/UX Designer & Creative Professional Portfolio",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@Kishor_Biswas19",
    creator: "@Kishor_Biswas19",
    title: "NS Kishor (Kishor Biswas) | UI/UX Designer & Creative Professional",
    description:
      "Official portfolio of NS Kishor (Kishor Biswas / কিশোর বিশ্বাস) — UI/UX Designer & Frontend Developer from Khulna, Bangladesh.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: [
      { url: "/kishor-logo.png", sizes: "32x32", type: "image/png" },
      { url: "/kishor-biswas-logo.png", sizes: "500x500", type: "image/png" },
    ],
    apple: "/kishor-biswas-logo.png",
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
        {/* Google tag (gtag.js) */}
        <script
          async
          src="https://www.googletagmanager.com/gtag/js?id=G-D0QQEX37VB"
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              gtag('js', new Date());

              gtag('config', 'G-D0QQEX37VB');
            `,
          }}
        />

        {/* Structured Data: Schema.org Person, WebSite & Portfolio Works */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(PERSON_SCHEMA),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(WEBSITE_SCHEMA),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(PORTFOLIO_WORKS_SCHEMA),
          }}
        />
      </head>
      <body
        className={`${inter.variable} ${playfair.variable} antialiased bg-[#0a0a0c] text-white font-sans selection:bg-white selection:text-black`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
