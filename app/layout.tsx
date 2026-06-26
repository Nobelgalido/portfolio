import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Alfred Nobel Galido — Software Developer",
  description: "Junior Full Stack Developer based in Manila, Philippines. Building web apps with React, Next.js, .NET, and more.",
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
