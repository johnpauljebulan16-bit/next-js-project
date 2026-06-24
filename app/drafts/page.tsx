export const dynamic = "force-dynamic";

import Link from "next/link";
import { redirect } from "next/navigation";
import { getPrismaClient } from "../lib/prisma";

type DraftPost = {
  id: string;
  title: string;
  content: string | null;
  published: boolean;
};

async function getDraftPosts(): Promise<DraftPost[]> {
  const prisma = getPrismaClient();
  return prisma.post.findMany({
    where: { published: false },
    orderBy: { title: "asc" },
  });
}

async function publishDraft(formData: FormData) {
  "use server";

  const id = formData.get("id")?.toString();
  if (!id) {
    throw new Error("Draft ID is required");
  }

  const prisma = getPrismaClient();
  await prisma.post.update({
    where: { id },
    data: { published: true },
  });

  redirect("/");
}

export default async function DraftsPage() {
  const drafts = await getDraftPosts();

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-10">
      <div className="mb-8 overflow-hidden rounded-[2rem] border border-white/10 bg-[#0d1d42]/95 p-8 shadow-[0_30px_90px_-60px_rgba(0,0,0,0.8)]">
        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.32em] text-[#93c5fd]">Drafts</p>
            <h1 className="mt-3 text-3xl font-semibold text-white">Draft posts</h1>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">
              Save posts as drafts and publish them when they are ready. Your draft workflow is centralized here.
            </p>
          </div>
          <Link
            href="/posts/create"
            className="inline-flex items-center justify-center rounded-full bg-[#4f46e5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#4338ca]"
          >
            Add Post
          </Link>
        </div>
      </div>

      {drafts.length === 0 ? (
        <div className="rounded-[1.75rem] border border-dashed border-white/10 bg-[#0e1a34]/90 p-16 text-center shadow-[0_30px_60px_-30px_rgba(0,0,0,0.7)]">
          <p className="text-lg font-semibold text-white">No drafts yet</p>
          <p className="mt-3 max-w-xl mx-auto text-sm leading-6 text-slate-400">Write your first post and save it as a draft to publish later.</p>
        </div>
      ) : (
        <div className="grid gap-6">
          {drafts.map((draft) => (
            <article key={draft.id} className="overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0d1d42]/95 p-7 shadow-[0_24px_64px_-32px_rgba(0,0,0,0.7)] transition hover:-translate-y-1 hover:border-[#4f46e5]">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                <div>
                  <h2 className="text-2xl font-semibold text-white">{draft.title}</h2>
                  <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-300">{draft.content ?? "No content provided."}</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <form action={publishDraft}>
                    <input type="hidden" name="id" value={draft.id} />
                    <button
                      type="submit"
                      className="rounded-full bg-[#4f46e5] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#4338ca]"
                    >
                      Publish
                    </button>
                  </form>
                  <form
                    action={async (formData: FormData) => {
                      "use server";
                      const id = formData.get("id")?.toString();
                      if (!id) throw new Error("id required");
                      const prisma = getPrismaClient();
                      await prisma.post.delete({ where: { id } });
                      redirect("/drafts");
                    }}
                  >
                    <input type="hidden" name="id" value={draft.id} />
                    <button
                      type="submit"
                      className="rounded-full border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-slate-200 transition hover:bg-white/10"
                    >
                      Delete
                    </button>
                  </form>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
