import { getCurrentUser } from "@/lib/auth";
import { getPost, editPost } from "@/lib/blog";
import Field from "@/components/Field";
import Button from "@/components/Button";

type EditPostPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditBlogPostPage(props: EditPostPageProps) {
  const user = await getCurrentUser();
  if (!user) {
    return (
      <p className="max-w-xl mx-auto mt-8 p-6 text-center text-red-600 font-semibold">
        Vous devez être connecté pour modifier un article.
      </p>
    );
  }

  const { id } = await props.params;
  const post = await getPost(id);

  if (!post) {
    return <p className="text-center mt-8">Article introuvable.</p>;
  }

  return (
    <section className="max-w-xl mx-auto mt-8 p-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
      <h1 className="text-2xl font-bold mb-6 dark:text-white">
        Modifier l&apos;article
      </h1>

      <form action={editPost} className="flex flex-col gap-4">
        <input type="hidden" name="id" value={post.id} />

        <Field
          label="Titre de l'article :"
          className="flex flex-col gap-1 font-medium dark:text-slate-200"
          inputClassName="p-2 rounded border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
          type="text"
          name="title"
          defaultValue={post.title}
          required
        />

        <label className="flex flex-col gap-1 font-medium dark:text-slate-200">
          Contenu :
          <textarea
            name="content"
            rows={5}
            defaultValue={post.content}
            className="p-2 rounded border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            required
          />
        </label>

        <Button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg"
        >
          Enregistrer
        </Button>
      </form>
    </section>
  );
}