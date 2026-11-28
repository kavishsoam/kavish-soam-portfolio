import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto max-w-3xl px-5 py-28">
      <p className="text-xs tracking-[0.22em] text-copper uppercase">404</p>
      <h1 className="serif mt-4 text-5xl font-light">This page is not on the site.</h1>
      <Link href="/" className="mt-8 inline-block text-sm underline-offset-4 hover:underline">
        Back to the portfolio
      </Link>
    </main>
  );
}
