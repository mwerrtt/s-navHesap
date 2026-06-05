import Link from "next/link";

export function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/40 backdrop-blur-xl">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
        <Link href="/" className="group flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-violet-600 to-cyan-500 text-sm font-bold text-white">
            SH
          </div>
          <span className="text-lg font-bold text-white group-hover:text-violet-300 transition-colors">
            SınavHesap
          </span>
        </Link>

        <nav className="flex items-center gap-4 sm:gap-6">
          <Link
            href="/"
            className="text-sm text-white/70 hover:text-white transition-colors"
          >
            Hesapla
          </Link>
          <Link
            href="/about"
            className="text-sm text-white/70 hover:text-white transition-colors"
          >
            Hakkında
          </Link>
          <Link
            href="/admin/login"
            className="rounded-lg bg-white/10 px-3 py-1.5 text-sm text-white/80 hover:bg-white/20 transition-colors"
          >
            Admin
          </Link>
        </nav>
      </div>
    </header>
  );
}
