"use client";

import { useActionState } from "react";
import { createPostAction, updatePostAction } from "@/app/actions/posts";
import { initialActionState, type PostWithAuthor } from "@/lib/types";
import { SubmitButton } from "@/components/submit-button";

export function PostForm({ post }: { post?: PostWithAuthor }) {
  const action = post ? updatePostAction : createPostAction;
  const [state, formAction] = useActionState(action, initialActionState);

  return (
    <form action={formAction} className="page-panel space-y-6 p-5 sm:p-7">
      {post ? <input name="postId" type="hidden" value={post.id} /> : null}

      <label className="grid gap-2 text-sm font-semibold text-slate-800">
        Title
        <input
          className="field"
          defaultValue={post?.title}
          name="title"
          placeholder="How AI changes everyday writing"
          required
          type="text"
        />
      </label>

      <label className="grid gap-2 text-sm font-semibold text-slate-800">
        Featured image URL
        <input
          className="field"
          defaultValue={post?.featured_image_url ?? ""}
          name="featuredImageUrl"
          placeholder="https://images.unsplash.com/..."
          type="url"
        />
      </label>

      <label className="grid gap-2 text-sm font-semibold text-slate-800">
        Body content
        <textarea
          className="field min-h-80 resize-y leading-7"
          defaultValue={post?.body}
          name="body"
          placeholder="Write the complete blog post here..."
          required
        />
      </label>

      {state.message ? (
        <p className={state.status === "error" ? "form-error" : "form-success"}>{state.message}</p>
      ) : null}

      <SubmitButton className="primary-button" pendingLabel="Generating summary...">
        {post ? "Save changes" : "Publish post"}
      </SubmitButton>
    </form>
  );
}
