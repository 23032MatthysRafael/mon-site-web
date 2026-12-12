import Link from "next/link";

export default function HomePage() {
  return (
    <section className="max-w-3xl mx-auto mt-12 p-6 text-center">
      <h1 className="text-3xl md:text-4xl font-bold mb-4 dark:text-white">
        Bienvenue sur le site de Matthys Rafael
      </h1>
      <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">
        Étudiant en ingénierie industrielle (Génie Électrique) à l&apos;ECAM
        Bruxelles. Découvrez mon parcours, mes compétences et mes articles.
      </p>

      <div className="flex flex-col md:flex-row justify-center gap-4">
        <Link
          href="/cv"
          className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-6 py-3 rounded-lg transition"
        >
          Consulter mon CV
        </Link>
        <Link
          href="/blog"
          className="bg-slate-200 hover:bg-slate-300 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-white font-semibold px-6 py-3 rounded-lg transition"
        >
          Lire le Blog
        </Link>
      </div>
    </section>
  );
}