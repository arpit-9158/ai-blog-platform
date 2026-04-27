import Link from "next/link";
import { BookOpen, LayoutDashboard, LogOut, PenLine, ShieldCheck, Sparkles } from "lucide-react";
import { logoutAction } from "@/app/actions/auth";
import { getCurrentProfile } from "@/lib/auth";
import { MotionHeader } from "@/components/motion-primitives";
import { SubmitButton } from "@/components/submit-button";

export async function SiteHeader() {
  const profile = await getCurrentProfile();

  return (
    <MotionHeader className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur-xl">
      <div className="section-shell flex flex-wrap items-center justify-between gap-4 py-4">
        <Link className="flex items-center gap-3 text-lg font-semibold text-slate-950" href="/">
          <span className="flex size-10 items-center justify-center rounded-lg bg-[linear-gradient(135deg,#08111f,#087f7b_55%,#ef6f5e)] text-white shadow-lg shadow-slate-900/15">
            <BookOpen className="size-5" />
          </span>
          <span className="leading-tight">
            AI Blog Desk
            <span className="block text-xs font-medium text-slate-500">Gemini publishing suite</span>
          </span>
        </Link>

        <nav className="flex flex-wrap items-center gap-2 text-sm font-medium">
          <Link className="nav-link" href="/">
            Posts
          </Link>

          {profile?.role === "author" || profile?.role === "admin" ? (
            <Link className="nav-link" href="/author">
              <PenLine className="size-4" />
              Author
            </Link>
          ) : null}

          {profile?.role === "admin" ? (
            <Link className="nav-link" href="/admin">
              <ShieldCheck className="size-4" />
              Admin
            </Link>
          ) : null}

          {profile ? (
            <>
              <span className="hidden items-center gap-2 rounded-full border border-slate-200 bg-slate-50 px-3 py-2 text-slate-700 sm:flex">
                <LayoutDashboard className="size-4" />
                {profile.full_name} · {profile.role}
              </span>
              <form action={logoutAction}>
                <SubmitButton className="icon-button" pendingLabel="...">
                  <LogOut className="size-4" aria-hidden="true" />
                  <span className="sr-only">Log out</span>
                </SubmitButton>
              </form>
            </>
          ) : (
            <>
              <Link className="ghost-button hidden sm:inline-flex" href="/signup">
                <Sparkles className="size-4" />
                Join
              </Link>
          <Link className="primary-button px-4 py-2" href="/login">
                Log in
              </Link>
            </>
          )}
        </nav>
      </div>
    </MotionHeader>
  );
}
