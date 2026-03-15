// frontend/app/layout.tsx
import type { Metadata } from "next";
import "./globals.css"; // If you have a globals.css file

export const metadata: Metadata = {
  title: "NestUp | Dorm Management System",
  description: "UPLB Student Accommodation Tracker",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        {/* You can add a Navbar or Sidebar here later */}
        {children}
      </body>
    </html>
  );
}