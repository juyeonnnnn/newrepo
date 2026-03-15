import type { Metadata } from "next";
import { Poppins, Sora, Inter, Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

// create font
const poppins = Poppins({
  variable: "--font-poppins",
  subsets: ["latin"],
  weight: ['500', '600'], // medium, semibold
});

const sora = Sora({
  variable: "--font-sora",
  subsets: ["latin"],
  weight: ['500', '600', '700', ], // semibold, bold
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  weight: ['400', '600', '700' ], // normal, semibold, bold
});

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  weight: ['400'],
});

const geistMono = Geist_Mono({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ['400'],
});

export const metadata: Metadata = {
  title: "NestUP",
  description: "Project Description",
};

// add variable
export default function RootLayout({ children, }: { children: React.ReactNode;}) {
  return (
    <html lang="en" className={`${poppins.variable} ${geistMono.variable} ${geist.variable} ${sora.variable} ${inter.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
