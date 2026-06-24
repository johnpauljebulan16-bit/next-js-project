import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "Posts App",
  description: "A simple blog app built with Next.js and Prisma",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-[#08132e] text-white">
        <header className="sticky top-0 z-20 border-b border-white/10 bg-[#08132e]/95 backdrop-blur-xl">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <Link href="/" className="text-2xl font-semibold tracking-tight text-white">
              Posts App
            </Link>
            <nav className="flex flex-wrap items-center justify-end gap-3 text-sm font-medium sm:gap-4">
              <Link href="/" className="text-slate-300 transition hover:text-white">
                Posts
              </Link>
              <Link href="/drafts" className="text-slate-300 transition hover:text-white">
                Drafts
              </Link>
              <Link
                href="/posts/create"
                className="rounded-full border border-white/15 bg-[#4f46e5] px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-indigo-500/10 transition hover:bg-[#3730a3]"
              >
                Add Post
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex min-h-[calc(100vh-92px)] flex-col">{children}</main>
      </body>
    </html>
  );
}
