import { getCurrentUser } from "@/lib/auth";
import { createPost } from "@/lib/blog";
import Field from "@/components/Field";
import Button from "@/components/Button";

export default async function NewBlogPostPage() {
  const user = await getCurrentUser();

  if (!user) {
    return (
      <p className="max-w-xl mx-auto mt-8 p-6 text-center text-red-600 font-semibold">
        Vous devez être connecté pour publier un article.
      </p>
    );
  }

  return (
    <section className="max-w-xl mx-auto mt-8 p-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
      <p className="text-sm text-slate-500 mb-2">
        Connecté en tant que : {user}
      </p>
      <h1 className="text-2xl font-bold mb-6 dark:text-white">
        Nouvel article
      </h1>

      <form action={createPost} className="flex flex-col gap-4">
        <Field
          label="Titre de l'article :"
          className="flex flex-col gap-1 font-medium dark:text-slate-200"
          inputClassName="p-2 rounded border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
          type="text"
          name="title"
          required
        />

        <label className="flex flex-col gap-1 font-medium dark:text-slate-200">
          Contenu :
          <textarea
            name="content"
            rows={5}
            className="p-2 rounded border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
            required
          />
        </label>

        <Button
          type="submit"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg"
        >
          Publier
        </Button>
      </form>
    </section>
  );
}