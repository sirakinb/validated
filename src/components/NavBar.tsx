import Link from "next/link";
import { AuthButtons } from "@/components/AuthButtons";

export function NavBar() {
  return (
    <header className="sticky top-0 z-50 bg-paper/80 backdrop-blur border-b border-ink/10">
      <div className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
        <Link href="/" className="flex items-center gap-2">
          <span className="h-2.5 w-2.5 rounded-full bg-accent" />
          <span className="text-lg font-semibold tracking-tight text-ink">
            Validated
          </span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm text-ink/70 md:flex">
          <Link href="#how" className="hover:text-ink transition">
            How it works
          </Link>
          <Link href="#experts" className="hover:text-ink transition">
            Experts
          </Link>
          <Link href="#trust" className="hover:text-ink transition">
            Trust
          </Link>
        </nav>
        <AuthButtons />
      </div>
    </header>
  );
}
