"use client";

import { useActionState } from "react";
import { login, register } from "@/lib/auth";
import Field from "@/components/Field";

export default function LoginPage() {
  const [loginState, loginAction] = useActionState(login, null);
  const [registerState, registerAction] = useActionState(register, null);

  const errorMessage = loginState?.error || registerState?.error;

  return (
    <section className="max-w-md mx-auto mt-10 p-6 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800">
      <h1 className="text-2xl font-bold mb-6 dark:text-white">Connexion</h1>

      <form action={loginAction} className="flex flex-col gap-4">
        <Field
          label="Identifiant :"
          className="flex flex-col gap-1 font-medium dark:text-slate-200"
          inputClassName="p-2 rounded border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
          type="text"
          name="login"
          placeholder="DIDIERDESCHAMPS@ecam.be"
          required
        />

        <Field
          label="Mot de passe :"
          className="flex flex-col gap-1 font-medium dark:text-slate-200"
          inputClassName="p-2 rounded border border-slate-300 dark:border-slate-600 dark:bg-slate-900 dark:text-white"
          type="password"
          name="password"
          placeholder="********"
          required
        />

        {errorMessage && (
          <p className="text-sm text-red-500 font-medium">{errorMessage}</p>
        )}

        <div className="flex gap-3 mt-2">
          <button
            type="submit"
            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-semibold py-2 px-4 rounded-lg"
          >
            Se connecter
          </button>
          <button
            type="submit"
            formAction={registerAction}
            className="flex-1 bg-slate-600 hover:bg-slate-700 text-white font-semibold py-2 px-4 rounded-lg"
          >
            S&apos;inscrire
          </button>
        </div>
      </form>
    </section>
  );
}