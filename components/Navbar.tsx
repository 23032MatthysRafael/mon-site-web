import Link from "next/link";

export default function Navbar() {
  return (
    <header className="bg-slate-900 text-white p-4 shadow-md">
      <nav className="max-w-4xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <Link href="/" className="text-xl font-bold text-blue-400">
          Matthys Rafael
        </Link>

        <ul className="flex flex-wrap justify-center gap-6">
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
        </ul>
      </nav>
    </header>
  );
}