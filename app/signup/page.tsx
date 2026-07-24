import Link from "next/link";
import { signup } from "@/app/auth/actions";

export default async function SignupPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <div className="mx-auto max-w-sm px-6 py-16">
      <p className="marquee-eyebrow mb-2 text-xs uppercase tracking-[0.2em] text-text-muted">
        First visit
      </p>
      <h1 className="mb-8 font-display text-4xl tracking-wide text-text">
        Create an account
      </h1>

      {error && (
        <p className="mb-4 rounded-md border border-velvet/40 bg-velvet/10 p-3 text-sm text-velvet">
          {error}
        </p>
      )}

      <form action={signup} className="flex flex-col gap-4">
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
            minLength={6}
            className="rounded-md border border-border bg-bg-elevated px-3 py-2 text-text focus:border-marquee-gold focus:outline-none"
          />
        </label>
        <button
          type="submit"
          className="mt-2 rounded-full bg-marquee-gold px-5 py-2 font-medium text-bg hover:opacity-90"
        >
          Sign up
        </button>
      </form>

      <p className="mt-6 text-sm text-text-muted">
        Already have an account?{" "}
        <Link href="/login" className="text-marquee-gold hover:underline">
          Log in
        </Link>
      </p>
    </div>
  );
}
