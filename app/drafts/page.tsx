import Link from "next/link";
import { redirect } from "next/navigation";
import prisma from "../lib/prisma";

async function getDraftPosts() {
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

  await prisma.post.update({
    where: { id },
    data: { published: true },
  });

  redirect("/drafts");
}

export default async function DraftsPage() {
  const drafts = await getDraftPosts();

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-zinc-500">Drafts</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white">Drafted posts</h1>
        </div>
        <Link
          href="/posts/create"
          className="inline-flex items-center justify-center rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
        >
          Add Post
        </Link>
      </div>

      {drafts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-zinc-300 bg-white p-16 text-center text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
          No drafts found.
        </div>
      ) : (
        <div className="grid gap-4">
          {drafts.map((draft) => (
            <article key={draft.id} className="overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950">
              <h2 className="text-xl font-semibold text-zinc-950 dark:text-white">{draft.title}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-600 dark:text-zinc-300">
                {draft.content ?? "No content provided."}
              </p>
                      <div className="mt-6 flex items-center gap-3">
                        <form action={publishDraft}>
                          <input type="hidden" name="id" value={draft.id} />
                          <button
                            type="submit"
                            className="rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
                          >
                            Publish
                          </button>
                        </form>
                        <form
                          action={async (formData: FormData) => {
                            "use server";
                            const id = formData.get("id")?.toString();
                            if (!id) throw new Error("id required");
                            await prisma.post.delete({ where: { id } });
                            redirect("/drafts");
                          }}
                        >
                          <input type="hidden" name="id" value={draft.id} />
                          <button
                            type="submit"
                            className="rounded-md border border-zinc-200 bg-transparent px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200"
                          >
                            Delete
                          </button>
                        </form>
                      </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
