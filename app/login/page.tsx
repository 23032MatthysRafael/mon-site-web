import { login, register } from "@/lib/auth";
import Field from "@/components/Field";
import Button from "@/components/Button";

export default function LoginPage() {
  return (
    <section className="max-w-md mx-auto mt-10 p-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 shadow-md">
      <h1 className="text-2xl font-bold mb-6 text-center dark:text-white">
        Connexion
      </h1>

      <form action={login} className="flex flex-col gap-4">
        <Field
          label="Identifiant (Email) :"
          className="flex flex-col gap-1 font-medium dark:text-slate-200"
          inputClassName="p-2 rounded border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
          type="email"
          name="login"
          placeholder="alex@ecam.be"
          required
        />

        <Field
          label="Mot de passe :"
          className="flex flex-col gap-1 font-medium dark:text-slate-200"
          inputClassName="p-2 rounded border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
          type="password"
          name="password"
          placeholder="••••••••"
          required
        />

        <div className="flex gap-3 mt-2">
          <Button
            type="submit"
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg transition"
          >
            Se connecter
          </Button>

          <Button
            type="submit"
            formAction={register}
            className="flex-1 bg-slate-600 hover:bg-slate-700 text-white font-semibold py-2 px-4 rounded-lg transition"
          >
            S'inscrire
          </Button>
        </div>
      </form>
    </section>
  );
}