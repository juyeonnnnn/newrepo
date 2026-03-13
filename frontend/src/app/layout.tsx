// src/app/layout.tsx

import type { Metadata } from "next";
import "@/app/globals.css";

export const metadata: Metadata = {
  title: "NestUP — University Student Accommodation Tracker",
  description: "Find and apply for UPLB-area dormitories, boarding houses, and residence halls.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}