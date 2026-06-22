import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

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
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-zinc-50 text-zinc-950 dark:bg-black dark:text-white">
        <header className="border-b border-zinc-200 bg-white/95 backdrop-blur dark:border-zinc-800 dark:bg-zinc-950/95">
          <div className="mx-auto flex max-w-6xl flex-col gap-3 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center justify-between gap-6">
              <Link href="/" className="text-xl font-semibold text-zinc-950 dark:text-white">
                Posts App
              </Link>
              <nav className="hidden items-center gap-4 text-sm font-medium sm:flex">
                <Link href="/" className="text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white">
                  Posts
                </Link>
                <Link href="/drafts" className="text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white">
                  Drafts
                </Link>
                <Link
                  href="/posts/create"
                  className="rounded-full border border-zinc-200 bg-zinc-950 px-4 py-2 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:border-zinc-700 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
                >
                  Add Post
                </Link>
              </nav>
            </div>
            <nav className="flex items-center gap-3 sm:hidden">
              <Link href="/" className="text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white">
                Posts
              </Link>
              <Link href="/drafts" className="text-sm font-medium text-zinc-600 hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white">
                Drafts
              </Link>
              <Link href="/posts/create" className="text-sm font-semibold text-zinc-950 dark:text-white">
                Add Post
              </Link>
            </nav>
          </div>
        </header>
        <main className="flex min-h-[calc(100vh-84px)] flex-col">{children}</main>
      </body>
    </html>
  );
}
