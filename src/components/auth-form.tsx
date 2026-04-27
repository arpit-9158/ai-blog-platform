"use client";

import { useActionState } from "react";
import { loginAction, signUpAction } from "@/app/actions/auth";
import { initialActionState } from "@/lib/types";
import { SubmitButton } from "@/components/submit-button";

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const action = mode === "login" ? loginAction : signUpAction;
  const [state, formAction] = useActionState(action, initialActionState);
  const isSignup = mode === "signup";

  return (
    <form action={formAction} className="space-y-5">
      {isSignup ? (
        <label className="grid gap-2 text-sm font-semibold text-slate-800">
          Full name
          <input
            className="field"
            name="fullName"
            placeholder="Aarav Mehta"
            required
            type="text"
          />
        </label>
      ) : null}

      <label className="grid gap-2 text-sm font-semibold text-slate-800">
        Email
        <input className="field" name="email" placeholder="you@example.com" required type="email" />
      </label>

      <label className="grid gap-2 text-sm font-semibold text-slate-800">
        Password
        <input className="field" minLength={8} name="password" required type="password" />
      </label>

      {isSignup ? (
        <label className="grid gap-2 text-sm font-semibold text-slate-800">
          Role
          <select className="field" name="role" defaultValue="viewer">
            <option value="viewer">Viewer</option>
            <option value="author">Author</option>
          </select>
        </label>
      ) : null}

      {state.message ? (
        <p className={state.status === "error" ? "form-error" : "form-success"}>{state.message}</p>
      ) : null}

      <SubmitButton className="primary-button w-full" pendingLabel="Please wait...">
        {isSignup ? "Create account" : "Log in"}
      </SubmitButton>
    </form>
  );
}
