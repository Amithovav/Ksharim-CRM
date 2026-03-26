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
      <body className="min-h-screen bg-[#fafaf9] font-sans antialiased">
        <header className="sticky top-0 z-50 border-b border-slate-200/90 bg-white/90 shadow-sm backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5">
            <Link
              href="/"
              className="relative block h-[52px] w-[min(100%,280px)] min-w-[200px] shrink-0 transition-opacity hover:opacity-90 sm:h-14 sm:min-w-[240px]"
            >
              <Image
                src="/brand/logo-nifgaey.png"
                alt="קשרים"
                fill
                className="object-contain object-right"
                sizes="(max-width: 640px) 220px, 280px"
                priority
              />
            </Link>
            <nav className="flex flex-wrap items-center gap-2 text-sm">
              <Link
                href="/mentees/new"
                className="rounded-lg bg-primary px-4 py-2 font-medium text-primary-foreground shadow-sm transition hover:bg-primary/90"
              >
                מנטי חדש
              </Link>
              <Link
                href="/mentors/new"
                className="rounded-lg border border-slate-200 bg-white px-4 py-2 font-medium text-primary transition hover:border-primary/25 hover:bg-muted"
              >
                מנטור חדש
              </Link>
            </nav>
          </div>
        </header>
        <main className="mx-auto max-w-6xl px-4 py-8 md:py-10">{children}</main>
      </body>
    </html>
  );
}
