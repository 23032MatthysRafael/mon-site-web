import Link from "next/link";
import { getPost } from "@/lib/blog";

type BlogPostPageProps = {
  params: Promise<{ id: string }>;
};

export default async function BlogPostPage(props: BlogPostPageProps) {
  const id = Number((await props.params).id);
  const post = await getPost(id);

  if (!post) {
    return <p className="p-6">Article introuvable.</p>;
  }

  return (
    <article className="max-w-3xl mx-auto mt-8 p-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
      <Link href="/blog" className="text-blue-500 text-sm">
        ← Retour au blog
      </Link>
      <h1 className="text-3xl font-bold mt-4 mb-4 dark:text-white">
        {post.title}
      </h1>
      <p className="text-slate-700 dark:text-slate-300 whitespace-pre-line">
        {post.content}
      </p>
    </article>
  );
}