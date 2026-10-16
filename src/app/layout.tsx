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
  title: "Kishor Biswas — UI/UX Designer",
  description:
    "Digital experiences that inspire. Portfolio of Kishor Biswas, digital designer specialising in UI/UX, brand systems, and interactive experiences.",
  keywords: [
    "digital designer",
    "portfolio",
    "UI/UX",
    "brand systems",
    "interaction design",
    "UI/UX Designer",
  ],
  authors: [{ name: "Kishor Biswas" }],
  icons: {
    icon: "/kishor-logo.png",
  },
  openGraph: {
    title: "Kishor Biswas — UI/UX Designer",
    description:
      "Digital experiences that inspire. Portfolio of Kishor Biswas.",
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
      <body
        className={`${inter.variable} ${playfair.variable} antialiased bg-[#0a0a0c] text-white font-sans selection:bg-white selection:text-black`}
      >
        {children}
        <Toaster />
      </body>
    </html>
  );
}
