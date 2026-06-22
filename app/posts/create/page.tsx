import { redirect } from "next/navigation";
import prisma from "../../lib/prisma";

async function createPost(formData: FormData) {
  "use server";

  const title = formData.get("title")?.toString().trim();
  const content = formData.get("content")?.toString().trim() || null;

  if (!title) {
    throw new Error("Title is required");
  }

  await prisma.post.create({
    data: {
      title,
      content,
      published: false,
    },
  });

  redirect("/drafts");
}

export default function CreatePostPage() {
  return (
    <div className="mx-auto w-full max-w-3xl px-6 py-10">
      <div className="mb-10">
        <p className="text-sm font-semibold uppercase tracking-[0.24em] text-zinc-500">Create Post</p>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white">Add a new post</h1>
      </div>

      <form action={createPost} className="grid gap-6 rounded-3xl border border-zinc-200 bg-white p-8 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
        <div className="grid gap-2">
          <label htmlFor="title" className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Title
          </label>
          <input
            id="title"
            name="title"
            type="text"
            placeholder="Working with Databases in Next.js Using Prisma"
            className="w-full rounded-2xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-950 outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-200 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-white dark:focus:ring-zinc-800"
            required
          />
        </div>

        <div className="grid gap-2">
          <label htmlFor="content" className="text-sm font-medium text-zinc-900 dark:text-zinc-100">
            Content
          </label>
          <textarea
            id="content"
            name="content"
            rows={10}
            placeholder="Next.js is a database-agnostic web-based framework..."
            className="min-h-[220px] w-full rounded-3xl border border-zinc-200 bg-white px-4 py-4 text-sm leading-6 text-zinc-950 outline-none transition focus:border-zinc-900 focus:ring-2 focus:ring-zinc-200 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-50 dark:focus:border-white dark:focus:ring-zinc-800"
          />
        </div>

        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-zinc-950 px-6 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
        >
          Save draft
        </button>
      </form>
    </div>
  );
}
