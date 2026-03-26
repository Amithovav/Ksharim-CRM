import type { Metadata } from "next";
import { Heebo } from "next/font/google";
import Image from "next/image";
import Link from "next/link";
import "./globals.css";

const heebo = Heebo({
  subsets: ["hebrew", "latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-heebo",
});

export const metadata: Metadata = {
  title: "קשרים — תכנית המנטורינג לנכי צה״ל",
  description: "ניהול מחזורים, מנטיים ומנטורים",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="he" dir="rtl" className={heebo.variable}>
      <body className="min-h-screen bg-[#f5f3ef] font-sans antialiased">
        <header className="sticky top-0 z-50 border-b border-[#e5e7eb] bg-white shadow-sm">
          <div className="mx-auto flex h-16 max-w-[1200px] items-center justify-between px-4">
            <Link
              href="/"
              className="relative block h-12 w-[min(100%,200px)] shrink-0 transition-opacity hover:opacity-90"
            >
              <Image
                src="/brand/logo-nifgaey.png"
                alt="קשרים"
                fill
                className="object-contain object-right"
                sizes="200px"
                priority
              />
            </Link>
            <nav className="flex items-center gap-2 text-sm">
              <Link
                href="/mentees/new"
                className="rounded-lg bg-primary px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-primary/90"
              >
                מנטי חדש
              </Link>
              <Link
                href="/mentors/new"
                className="rounded-lg border border-[#e5e7eb] bg-white px-4 py-2 text-sm font-medium text-primary shadow-sm transition hover:border-primary/20 hover:bg-[#f5f3ef]"
              >
                מנטור חדש
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-[1200px] px-4 py-8 md:py-10">{children}</main>
      </body>
    </html>
  );
}
