import Link from "next/link";

export default function NotFound() {
  return (
    <main className="mx-auto grid w-full max-w-lg flex-1 place-items-center px-5 py-16 text-center">
      <div className="space-y-4">
        <p className="eyebrow">404</p>
        <h1 className="text-3xl font-semibold text-slate-950">Post not found</h1>
        <Link className="primary-button mx-auto w-fit" href="/">
          Back to posts
        </Link>
      </div>
    </main>
  );
}
