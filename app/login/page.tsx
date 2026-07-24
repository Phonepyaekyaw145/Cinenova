import Link from "next/link";
import { login } from "@/app/auth/actions";

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; message?: string; next?: string }>;
}) {
  const { error, message, next } = await searchParams;

  return (
    <div className="mx-auto max-w-sm px-6 py-16">
      <p className="marquee-eyebrow mb-2 text-xs uppercase tracking-[0.2em] text-text-muted">
        Welcome back
      </p>
      <h1 className="mb-8 font-display text-4xl tracking-wide text-text">
        Log in
      </h1>

      {message && (
        <p className="mb-4 rounded-md border border-marquee-gold/40 bg-marquee-gold/10 p-3 text-sm text-marquee-gold">
          {message}
        </p>
      )}
      {error && (
        <p className="mb-4 rounded-md border border-velvet/40 bg-velvet/10 p-3 text-sm text-velvet">
          {error}
        </p>
      )}

      <form action={login} className="flex flex-col gap-4">
        <input type="hidden" name="next" value={next ?? "/"} />
        <label className="flex flex-col gap-1 text-sm text-text-muted">
          Email
          <input
            type="email"
            name="email"
            required
            className="rounded-md border border-border bg-bg-elevated px-3 py-2 text-text focus:border-marquee-gold focus:outline-none"
          />
        </label>
        <label className="flex flex-col gap-1 text-sm text-text-muted">
          Password
          <input
            type="password"
            name="password"
            required
            className="rounded-md border border-border bg-bg-elevated px-3 py-2 text-text focus:border-marquee-gold focus:outline-none"
          />
        </label>
        <button
          type="submit"
          className="mt-2 rounded-full bg-marquee-gold px-5 py-2 font-medium text-bg hover:opacity-90"
        >
          Log in
        </button>
      </form>

      <p className="mt-6 text-sm text-text-muted">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="text-marquee-gold hover:underline">
          Sign up
        </Link>
      </p>
    </div>
  );
}
