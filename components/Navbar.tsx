import Link from "next/link";
import { logout } from "@/app/auth/actions";

export default function Navbar({
  userEmail,
  isAdmin,
}: {
  userEmail: string | null;
  isAdmin: boolean;
}) {
  return (
    <header className="border-b border-border bg-bg-elevated">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <Link
          href="/"
          className="font-display text-3xl tracking-wide text-marquee-gold"
        >
          MOVIEHUB
        </Link>

        <nav className="flex items-center gap-6 text-sm text-text-muted">
          <Link href="/" className="hover:text-text">
            Browse
          </Link>
          {userEmail && (
            <Link href="/favorites" className="hover:text-text">
              Favorites
            </Link>
          )}
          {isAdmin && (
            <Link href="/admin" className="hover:text-text">
              Admin
            </Link>
          )}

          {userEmail ? (
            <form action={logout} className="flex items-center gap-3">
              <span className="hidden text-text-muted sm:inline">
                {userEmail}
              </span>
              <button
                type="submit"
                className="rounded-full border border-border px-4 py-1.5 text-text hover:border-marquee-gold hover:text-marquee-gold"
              >
                Log out
              </button>
            </form>
          ) : (
            <div className="flex items-center gap-3">
              <Link href="/login" className="hover:text-text">
                Log in
              </Link>
              <Link
                href="/signup"
                className="rounded-full bg-marquee-gold px-4 py-1.5 font-medium text-bg hover:opacity-90"
              >
                Sign up
              </Link>
            </div>
          )}
        </nav>
      </div>
    </header>
  );
}
