import Link from "next/link";
import { BookOpen, Code2, ShieldCheck, Sparkles } from "lucide-react";

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t border-slate-200/80 bg-white/80">
      <div className="section-shell grid gap-8 py-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <span className="flex size-10 items-center justify-center rounded-lg bg-slate-950 text-white">
              <BookOpen className="size-5" />
            </span>
            <div>
              <p className="font-semibold text-slate-950">AI Blog Desk</p>
              <p className="text-sm text-slate-500">Next.js, Supabase, Gemini</p>
            </div>
          </div>
          <p className="max-w-md text-sm leading-6 text-slate-600">
            A role-based publishing workspace with AI summaries, comments, search, and clean admin
            controls.
          </p>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-slate-950">Product</h3>
          <div className="grid gap-2 text-sm text-slate-600">
            <Link className="hover:text-teal-700" href="/">
              Browse posts
            </Link>
            <Link className="hover:text-teal-700" href="/author">
              Author desk
            </Link>
            <Link className="hover:text-teal-700" href="/admin">
              Admin console
            </Link>
          </div>
        </div>

        <div>
          <h3 className="mb-3 text-sm font-semibold text-slate-950">Highlights</h3>
          <div className="grid gap-2 text-sm text-slate-600">
            <span className="flex items-center gap-2">
              <Sparkles className="size-4 text-amber-500" />
              AI summaries
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="size-4 text-teal-700" />
              Role-based access
            </span>
            <span className="flex items-center gap-2">
              <Code2 className="size-4 text-slate-700" />
              Vercel-ready
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
