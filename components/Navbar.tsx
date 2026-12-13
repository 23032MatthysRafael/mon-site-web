import Link from "next/link";
import { getCurrentUser, logout } from "@/lib/auth";

export default async function Navbar() {
  const user = await getCurrentUser();

  return (
    <header className="bg-slate-900 text-white p-4 shadow-md">
      <nav className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <Link href="/" className="text-xl font-bold text-blue-400">
          Matthys Rafael
        </Link>

        <ul className="flex flex-wrap items-center justify-center gap-6">
          <li>
            <Link href="/" className="hover:text-blue-400 transition">
              Accueil
            </Link>
          </li>
          <li>
            <Link href="/cv" className="hover:text-blue-400 transition">
              Mon CV
            </Link>
          </li>
          <li>
            <Link href="/blog" className="hover:text-blue-400 transition">
              Blog
            </Link>
          </li>
          {user ? (
            <li className="flex items-center gap-3">
              <span className="text-sm text-blue-300 font-medium">{user}</span>
              <form action={logout}>
                <button
                  type="submit"
                  className="bg-red-600 hover:bg-red-500 px-3 py-1 rounded-md text-sm"
                >
                  Déconnexion
                </button>
              </form>
            </li>
          ) : (
            <li>
              <Link
                href="/login"
                className="bg-blue-600 hover:bg-blue-500 px-3 py-1 rounded-md"
              >
                Connexion
              </Link>
            </li>
          )}
        </ul>
      </nav>
    </header>
  );
}