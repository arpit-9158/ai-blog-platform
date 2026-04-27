import Link from "next/link";
import { LockKeyhole, Sparkles } from "lucide-react";
import { AuthForm } from "@/components/auth-form";
import { FadeUp } from "@/components/motion-primitives";

export default function LoginPage() {
  return (
    <main className="section-shell grid flex-1 place-items-center py-12">
      <FadeUp className="grid w-full max-w-5xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 md:grid-cols-[0.95fr_1.05fr]">
        <div className="hidden bg-slate-950 p-8 text-white md:block">
          <div className="flex h-full flex-col justify-between">
            <div className="pill w-fit border-white/10 bg-white/10 text-teal-50">
              <Sparkles className="size-4 text-amber-300" />
              Secure workspace
            </div>
            <div className="space-y-4">
              <LockKeyhole className="size-10 text-teal-200" />
              <h2 className="text-3xl font-semibold leading-tight">Continue publishing with role-safe access.</h2>
              <p className="leading-7 text-slate-300">
                Authors manage their own content, viewers join discussions, and admins keep the
                workspace clean.
              </p>
            </div>
          </div>
        </div>

        <div className="p-7 sm:p-10">
          <div className="mb-8 space-y-2">
            <p className="eyebrow">Welcome back</p>
            <h1 className="text-3xl font-semibold text-slate-950">Log in</h1>
            <p className="text-sm leading-6 text-slate-600">
              New here?{" "}
              <Link className="font-semibold text-teal-800" href="/signup">
                Create an account
              </Link>
            </p>
          </div>
          <AuthForm mode="login" />
        </div>
      </FadeUp>
    </main>
  );
}
