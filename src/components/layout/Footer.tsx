import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-black/20 mt-auto">
      <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <p className="text-sm text-white/50">
            © {new Date().getFullYear()} SınavHesap — İEÜ Bilgisayar Programcılığı
          </p>
          <div className="flex gap-4 text-sm text-white/50">
            <Link href="/about" className="hover:text-white/80 transition-colors">
              Hakkında
            </Link>
            <Link
              href="/admin/login"
              className="hover:text-white/80 transition-colors"
            >
              Admin
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
