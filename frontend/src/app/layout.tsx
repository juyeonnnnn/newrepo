import type { Metadata } from "next";
import { Poppins, Sora, Geist, Geist_Mono } from "next/font/google";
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
  weight: ['700', ], // bold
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
    <html lang="en" className={`${poppins.variable} ${geistMono.variable} ${geist.variable} ${sora.variable}`}>
      <body suppressHydrationWarning>
        {children}
      </body>
    </html>
  );
}
