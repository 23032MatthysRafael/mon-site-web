import Link from "next/link";
import { deletePost, getPosts } from "@/lib/blog";
import Button from "@/components/Button";

export default async function BlogPage() {
  const posts = await getPosts();

  return (
    <section className="max-w-3xl mx-auto mt-8 p-4">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-bold dark:text-white">Mon Blog</h1>
        <Link
          href="/blog/new"
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          + Nouvel article
        </Link>
      </div>

      <div className="flex flex-col gap-4">
        {posts.map((post, id) => (
          <article
            key={id}
            className="p-5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-sm"
          >
            <h2 className="text-xl font-bold mb-2 dark:text-white">
              <Link href={`/blog/${id}`} className="hover:text-blue-500">
                {post.title}
              </Link>
            </h2>
            <p className="text-slate-600 dark:text-slate-300 mb-4">
              {post.content}
            </p>

            <div className="flex gap-3">
              <Link
                href={`/blog/edit/${id}`}
                className="text-sm bg-slate-200 dark:bg-slate-700 px-3 py-1 rounded"
              >
                Modifier
              </Link>

              <form action={deletePost.bind(null, post.id)}>
                <Button
                  type="submit"
                  className="text-sm bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded"
                >
                  Supprimer
                </Button>
              </form>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}