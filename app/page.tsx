import Link from "next/link";
import { redirect } from "next/navigation";
import prisma from "./lib/prisma";

async function getPublishedPosts() {
  return prisma.post.findMany({
    where: { published: true },
    orderBy: { title: "asc" },
  });
}

async function deletePost(formData: FormData) {
  "use server";

  const id = formData.get("id")?.toString();
  if (!id) throw new Error("Post id required");

  await prisma.post.delete({ where: { id } });
  redirect("/");
}

export default async function HomePage() {
  const posts = await getPublishedPosts();

  return (
    <div className="mx-auto w-full max-w-6xl px-6 py-10">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.24em] text-zinc-500">Published posts</p>
          <h1 className="mt-2 text-3xl font-semibold tracking-tight text-zinc-950 dark:text-white">Posts App</h1>
        </div>
        <Link
          href="/posts/create"
          className="inline-flex items-center justify-center rounded-full bg-zinc-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-zinc-800 dark:bg-zinc-100 dark:text-zinc-950 dark:hover:bg-zinc-200"
        >
          Add Post
        </Link>
      </div>

      {posts.length === 0 ? (
        <div className="rounded-3xl border border-dashed border-zinc-300 bg-white p-16 text-center text-sm text-zinc-600 dark:border-zinc-800 dark:bg-zinc-950 dark:text-zinc-300">
          No published posts found.
        </div>
      ) : (
        <div className="grid gap-4">
          {posts.map((post) => (
            <article key={post.id} className="overflow-hidden rounded-3xl border border-zinc-200 bg-white p-6 shadow-sm transition hover:border-zinc-300 dark:border-zinc-800 dark:bg-zinc-950">
              <h2 className="text-xl font-semibold text-zinc-950 dark:text-white">{post.title}</h2>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-zinc-600 dark:text-zinc-300">
                {post.content ?? "No content provided."}
              </p>
              <form action={deletePost} className="mt-4">
                <input type="hidden" name="id" value={post.id} />
                <button
                  type="submit"
                  className="rounded-md border border-zinc-200 bg-transparent px-3 py-2 text-sm font-medium text-zinc-700 hover:bg-zinc-50 dark:border-zinc-800 dark:text-zinc-200"
                >
                  Delete
                </button>
              </form>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
