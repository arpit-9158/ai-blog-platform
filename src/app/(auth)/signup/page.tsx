import Link from "next/link";
import { PenLine, ShieldCheck, Sparkles } from "lucide-react";
import { AuthForm } from "@/components/auth-form";
import { FadeUp } from "@/components/motion-primitives";

export default function SignupPage() {
  return (
    <main className="section-shell grid flex-1 place-items-center py-12">
      <FadeUp className="grid w-full max-w-5xl overflow-hidden rounded-lg border border-slate-200 bg-white shadow-2xl shadow-slate-900/10 md:grid-cols-[1.05fr_0.95fr]">
        <div className="p-7 sm:p-10">
          <div className="mb-8 space-y-2">
            <p className="eyebrow">Join the platform</p>
            <h1 className="text-3xl font-semibold text-slate-950">Create account</h1>
            <p className="text-sm leading-6 text-slate-600">
              Already registered?{" "}
              <Link className="font-semibold text-teal-800" href="/login">
                Log in
              </Link>
            </p>
          </div>
          <AuthForm mode="signup" />
        </div>

        <div className="hidden bg-slate-950 p-8 text-white md:block">
          <div className="flex h-full flex-col justify-between">
            <div className="pill w-fit border-white/10 bg-white/10 text-teal-50">
              <Sparkles className="size-4 text-amber-300" />
              Choose your role
            </div>
            <div className="space-y-5">
              <div className="flex gap-3 rounded-lg border border-white/10 bg-white/10 p-4">
                <PenLine className="mt-1 size-5 text-amber-300" />
                <div>
                  <p className="font-semibold">Author</p>
                  <p className="text-sm leading-6 text-slate-300">Create posts and generate summaries.</p>
                </div>
              </div>
              <div className="flex gap-3 rounded-lg border border-white/10 bg-white/10 p-4">
                <ShieldCheck className="mt-1 size-5 text-teal-200" />
                <div>
                  <p className="font-semibold">Viewer</p>
                  <p className="text-sm leading-6 text-slate-300">Read posts and join conversations.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </FadeUp>
    </main>
  );
}
