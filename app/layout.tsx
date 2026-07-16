import type { Metadata } from "next";
import { Archivo, Space_Mono, Hanken_Grotesk } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

const archivo = Archivo({
  subsets: ["latin"],
  weight: ["700", "800", "900"],
  variable: "--font-archivo",
});

const spaceMono = Space_Mono({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-space-mono",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-hanken",
});

export const metadata: Metadata = {
  title: "Counter. — Just good coffee.",
  description:
    "No frills, no fuss. A concrete counter, a serious grinder, and six things worth ordering.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${archivo.variable} ${spaceMono.variable} ${hanken.variable}`}
    >
      <body className="antialiased font-[family-name:var(--font-hanken)] bg-white text-[#0a0a0a]">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
