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
      <body className="min-h-screen bg-[#f7f2eb] font-sans antialiased">
        <header className="sticky top-0 z-50 border-b border-stone-200/80 bg-[#fffdf9]/95 shadow-md backdrop-blur-md">
          <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-5 sm:py-6">
            <Link
              href="/"
              className="relative block h-[220px] w-[min(100%,min(92vw,720px))] min-w-[280px] shrink-0 transition-opacity hover:opacity-90 sm:h-[276px] sm:min-w-[360px] md:h-[300px] md:min-w-[420px]"
            >
              <Image
                src="/brand/logo-nifgaey.png"
                alt="קשרים"
                fill
                className="object-contain object-right"
                sizes="(max-width: 640px) 90vw, (max-width: 1024px) 720px, 840px"
                priority
              />
            </Link>
            <nav className="flex flex-wrap items-center gap-2 text-sm">
              <Link
                href="/mentees/new"
                className="rounded-2xl bg-primary px-5 py-2.5 font-medium text-primary-foreground shadow-card transition hover:bg-primary/90"
              >
                מנטי חדש
              </Link>
              <Link
                href="/mentors/new"
                className="rounded-2xl border border-stone-200/90 bg-surface px-5 py-2.5 font-medium text-primary shadow-sm transition hover:border-primary/20 hover:bg-warm-muted"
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
