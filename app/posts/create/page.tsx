export const dynamic = "force-dynamic";

import { redirect } from "next/navigation";
import { getPrismaClient } from "../../lib/prisma";

async function createPost(formData: FormData) {
  "use server";

  const title = formData.get("title")?.toString().trim();
  const content = formData.get("content")?.toString().trim() || null;
  const intent = formData.get("intent")?.toString();

  if (!title) {
    throw new Error("Title is required");
  }

  const prisma = getPrismaClient();
  await prisma.post.create({
    data: {
      title,
      content,
      published: intent === "publish",
    },
  });

  if (intent === "publish") {
    redirect("/");
  }

  redirect("/drafts");
}

export default function CreatePostPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-10">
      <section className="mb-10 overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d1d42]/95 p-8 shadow-[0_30px_90px_-60px_rgba(0,0,0,0.8)]">
        <div className="text-white">
          <p className="text-sm uppercase tracking-[0.32em] text-[#93c5fd]">New post</p>
          <h1 className="mt-3 text-4xl font-semibold leading-tight">Create a beautiful post</h1>
          <p className="mt-4 text-sm leading-6 text-slate-300">
            Write your content quickly, then choose whether to save it as a draft or publish instantly.
          </p>
        </div>
      </section>

      <form action={createPost} className="grid gap-6 rounded-[2rem] border border-white/10 bg-[#0e1a34]/95 p-8 shadow-[0_30px_90px_-60px_rgba(0,0,0,0.8)]">
        <div className="grid gap-2">
          <label htmlFor="title" className="text-sm font-medium text-slate-200">
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Working with Databases in Next.js Using Prisma"
            className="w-full rounded-3xl border border-white/10 bg-[#11274c] px-4 py-3 text-sm text-white outline-none transition focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/20"
            required
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="content" className="text-sm font-medium text-slate-200">
            Content
          </label>
          <textarea
            id="content"
            name="content"
            rows={10}
            placeholder="Next.js is a database-agnostic web-based framework..."
            className="min-h-[220px] w-full rounded-[2rem] border border-white/10 bg-[#11274c] px-4 py-4 text-sm leading-6 text-white outline-none transition focus:border-[#4f46e5] focus:ring-2 focus:ring-[#4f46e5]/20"
          />
        </div>

        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <button
            type="submit"
            name="intent"
            value="draft"
            className="inline-flex items-center justify-center rounded-full bg-[#4f46e5] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#4338ca]"
          >
            Save draft
          </button>
          <button
            type="submit"
            name="intent"
            value="publish"
            className="inline-flex items-center justify-center rounded-full border border-white/15 bg-white/10 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/15"
          >
            Publish
          </button>
        </div>
      </form>
    </div>
  );
}
