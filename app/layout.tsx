import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Muse — Influencer Studio",
  description: "Your creative command center for content, community, and brand partnerships.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}