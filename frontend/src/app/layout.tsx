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
  weight: ['600'], // semibold
});

const geist = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist",
  subsets: ["latin"],
  weight: ['400', '500', '600', '700'],
});

export const metadata: Metadata = {
  title: "NestUP",
  description: "Project Description",
};

// add variable
export default function RootLayout({ children, }: { children: React.ReactNode;}) {
  return (
    <html lang="en" className={`${poppins.variable} ${geistMono.variable} ${geist.variable} ${sora.variable}`}>
      <body>
        {children}
      </body>
    </html>
  );
}
