import type { Metadata } from "next";
import "./globals.css";
import { SiteShell } from "@/components/site-shell";

export const metadata: Metadata = {
  title: "KRANCHEZ | Francis Gachoki",
  description: "Full-spectrum IT professional, software engineer and XAUUSD market analyst.",
  keywords: ["Francis Gachoki", "Software Engineering", "IT Professional", "XAUUSD", "Python", "TypeScript"]
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
