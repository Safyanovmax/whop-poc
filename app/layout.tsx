import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Orbit — Discord Community",
  description:
    "Orbit is a Discord community for people who actually show up. Pick a pass and join.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <header className="site-header">
          <Link href="/" className="brand">
            <span className="brand-dot" /> Orbit
          </Link>
        </header>
        <main className="container">{children}</main>
      </body>
    </html>
  );
}
