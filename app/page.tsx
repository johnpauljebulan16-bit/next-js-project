export const dynamic = "force-dynamic";

import Link from "next/link";
import { redirect } from "next/navigation";
import { getPrismaClient } from "./lib/prisma";

async function getPublishedPosts() {
  const prisma = getPrismaClient();
  return prisma.post.findMany({
    where: { published: true },
    orderBy: { title: "asc" },
  });
}

async function deletePost(formData: FormData) {
  "use server";

  const id = formData.get("id")?.toString();
  if (!id) throw new Error("Post id required");

  const prisma = getPrismaClient();
  await prisma.post.delete({ where: { id } });
  redirect("/");
}

export default async function HomePage() {
  const posts = await getPublishedPosts();

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-10">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#111e44] via-[#0c1634] to-[#091228] p-10 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.6)]">
        <div className="absolute -left-16 top-10 h-40 w-40 rounded-full bg-[#7c3aed]/20 blur-3xl"></div>
        <div className="absolute right-0 top-6 h-44 w-44 rounded-full bg-[#2563eb]/20 blur-3xl"></div>
        <div className="relative text-white">
          <p className="text-sm uppercase tracking-[0.32em] text-[#93c5fd]">Post Designer</p>
          <h1 className="mt-4 max-w-3xl text-4xl font-semibold leading-tight text-white sm:text-5xl">
            Build polished post designs with fast drafts and publish controls.
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300 sm:text-base">
            Manage your published posts and drafts in one beautiful editor. Save drafts, publish instantly, and keep your content workflow smooth.
          </p>
        </div>
      </section>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        {posts.length === 0 ? (
          <div className="rounded-[1.75rem] border border-white/10 bg-[#0e1a34]/90 p-12 text-center shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
            <p className="text-lg font-semibold text-white">No published posts yet</p>
            <p className="mt-3 text-sm leading-6 text-slate-300">Publish your first post now and showcase it on the home page.</p>
          </div>
        ) : (
          posts.map((post) => (
            <article key={post.id} className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0e1a34]/90 p-7 shadow-[0_24px_64px_-32px_rgba(0,0,0,0.7)] transition hover:-translate-y-1 hover:border-[#4f46e5] hover:bg-[#111f44]/95">
              <div className="space-y-4">
                <div className="flex items-center gap-3 text-sm text-[#93c5fd]">
                  <span className="inline-flex h-2.5 w-2.5 rounded-full bg-[#4f46e5]" />
                  Published
                </div>
                <h2 className="text-2xl font-semibold text-white">{post.title}</h2>
                <p className="text-sm leading-7 text-slate-300">{post.content ?? "No content provided."}</p>
              </div>
              <form action={deletePost} className="mt-6 flex justify-end">
                <input type="hidden" name="id" value={post.id} />
                <button
                  type="submit"
                  className="rounded-full border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Delete
                </button>
              </form>
            </article>
          ))
        )}
      </div>
    </div>
  );
}
