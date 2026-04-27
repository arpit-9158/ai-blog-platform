"use client";

import { useActionState } from "react";
import { createCommentAction } from "@/app/actions/posts";
import { initialActionState } from "@/lib/types";
import { SubmitButton } from "@/components/submit-button";

export function CommentForm({ postId }: { postId: string }) {
  const [state, formAction] = useActionState(createCommentAction, initialActionState);

  return (
    <form action={formAction} className="rounded-lg border border-slate-200 bg-white p-4 shadow-lg shadow-slate-900/5">
      <input name="postId" type="hidden" value={postId} />
      <textarea
        className="field min-h-28 resize-y"
        name="body"
        placeholder="Add a thoughtful comment"
        required
      />
      {state.message ? (
        <p className={state.status === "error" ? "form-error" : "form-success"}>{state.message}</p>
      ) : null}
      <div className="mt-3 flex justify-end">
        <SubmitButton className="secondary-button" pendingLabel="Posting...">
          Post comment
        </SubmitButton>
      </div>
    </form>
  );
}
