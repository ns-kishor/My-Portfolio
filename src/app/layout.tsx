import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";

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
  title: "Kishor Biswas | UI/UX Designer, Web Designer & Digital Creative",
  description:
    "Explore Kishor Biswas's portfolio featuring UI/UX design, web design, graphic design, digital marketing, and business strategy. Discover creative projects and digital solutions.",
  keywords: [
    "digital designer",
    "portfolio",
    "UI/UX",
    "brand systems",
    "interaction design",
    "UI/UX Designer",
    "UI UX Designer",
    "UI UX Designer Portfolio",
    "UI UX Designer Bangladesh",
    "Freelance UI UX Designer",
    "User Interface Designer",
    "User Experience Designer",
    "Product Designer",
    "Digital Product Designer",
    "Mobile App UI UX Designer",
    "Website UI UX Designer",
    "SaaS UI UX Designer",
    "Dashboard UI UX Designer",
    "Figma UI UX Designer",
    "Figma Product Designer",
    "Design System Designer",
    "UX Researcher",
    "User Experience Design",
    "Web Designer Bangladesh",
    "Website Designer Bangladesh",
    "Freelance Web Designer",
    "Web Design Portfolio",
    "Website Design Portfolio",
    "Professional Web Designer",
    "Responsive Web Designer",
    "UI UX Web Designer",
    "Website UI Designer",
    "Landing Page Designer",
    "Ecommerce Website Designer",
    "SaaS Website Designer",
    "Web Design and Development",
    "Website Design Services",
    "Graphic Designer Bangladesh",
    "Graphic Design Portfolio",
    "Freelance Graphic Designer",
    "Visual Designer",
    "Digital Designer",
    "Brand Identity Designer",
    "Logo Designer Bangladesh",
    "Social Media Designer",
    "Creative Designer Portfolio",
    "Motion Graphics Designer",
    "Digital Brand Designer",
    "Visual Communication Designer",
  ],
  authors: [{ name: "Kishor Biswas" }],
  icons: {
    icon: "/kishor-logo.png",
  },
  openGraph: {
    title: "Kishor Biswas — UI/UX Designer",
    description:
      "Explore Kishor Biswas's portfolio featuring UI/UX design",
    type: "website",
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
