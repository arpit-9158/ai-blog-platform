import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { MessageSquare, Sparkles, Trash2 } from "lucide-react";
import { CommentForm } from "@/components/comment-form";
import { FadeUp, Stagger, StaggerItem } from "@/components/motion-primitives";
import { SubmitButton } from "@/components/submit-button";
import { deleteCommentAction } from "@/app/actions/posts";
import { canManagePost, getCurrentProfile } from "@/lib/auth";
import { getPostById, getPostComments } from "@/lib/posts";
import { formatDate } from "@/lib/utils";

export default async function PostDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const [post, comments, profile] = await Promise.all([
    getPostById(id),
    getPostComments(id),
    getCurrentProfile(),
  ]);

  if (!post) {
    notFound();
  }

  const canEdit = canManagePost(profile, post.author_id);

  return (
    <main className="section-shell flex-1 py-10">
      <article className="mx-auto max-w-4xl space-y-8">
        <FadeUp className="space-y-5 text-center">
          <p className="eyebrow">
            {post.author?.full_name ?? "Unknown author"} · {formatDate(post.created_at)}
          </p>
          <h1 className="text-4xl font-semibold leading-tight text-slate-950 sm:text-5xl">{post.title}</h1>
          {canEdit ? (
            <Link className="secondary-button mx-auto w-fit" href={profile?.role === "admin" ? `/admin/posts/${post.id}/edit` : `/author/posts/${post.id}/edit`}>
              Edit post
            </Link>
          ) : null}
        </FadeUp>

        <FadeUp className="relative aspect-[16/8] overflow-hidden rounded-lg bg-slate-200 shadow-2xl shadow-slate-900/12" delay={0.06}>
          {post.featured_image_url ? (
            <Image alt="" className="object-cover" fill priority sizes="100vw" src={post.featured_image_url} unoptimized />
          ) : (
            <div className="flex h-full items-center justify-center bg-[linear-gradient(135deg,#0f172a,#0f766e_55%,#f59e0b)] text-lg font-semibold text-white">
              AI Blog Desk
            </div>
          )}
        </FadeUp>

        <FadeUp className="rounded-lg border border-teal-200 bg-teal-50/90 p-5 shadow-lg shadow-teal-900/5" delay={0.08}>
          <h2 className="mb-3 flex items-center gap-2 text-lg font-semibold text-teal-950">
            <Sparkles className="size-5 text-amber-500" />
            AI summary
          </h2>
          <p className="leading-7 text-teal-950">{post.summary}</p>
        </FadeUp>

        <FadeUp className="page-panel p-5 sm:p-8" delay={0.1}>
          <div className="prose-content">
          {post.body.split(/\n{2,}/).map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          </div>
        </FadeUp>
      </article>

      <FadeUp className="mx-auto mt-12 max-w-4xl space-y-6 border-t border-slate-200 pt-8">
        <div className="flex items-center justify-between">
          <h2 className="flex items-center gap-2 text-2xl font-semibold text-slate-950">
            <MessageSquare className="size-6 text-teal-700" />
            Comments
          </h2>
          <p className="rounded-full bg-white px-3 py-1 text-sm font-medium text-slate-600 shadow-sm">
            {comments.length} total
          </p>
        </div>

        {profile ? (
          <CommentForm postId={post.id} />
        ) : (
          <p className="rounded-lg border border-slate-200 bg-white p-4 text-sm text-slate-600 shadow-sm">
            <Link className="font-semibold text-teal-800" href="/login">
              Log in
            </Link>{" "}
            to comment.
          </p>
        )}

        <Stagger className="space-y-4">
          {comments.map((comment) => (
            <StaggerItem key={comment.id}>
            <div className="rounded-lg border border-slate-200 bg-white p-5 shadow-lg shadow-slate-900/5">
              <div className="mb-3 flex items-center justify-between gap-3">
                <p className="text-sm font-semibold text-slate-950">
                  {comment.author?.full_name ?? "Unknown"} · {formatDate(comment.created_at)}
                </p>
                {profile?.role === "admin" || profile?.id === comment.author_id ? (
                  <form action={deleteCommentAction}>
                    <input name="commentId" type="hidden" value={comment.id} />
                    <input name="postId" type="hidden" value={post.id} />
                    <SubmitButton className="icon-button" pendingLabel="...">
                      <Trash2 className="size-4" />
                      <span className="sr-only">Delete comment</span>
                    </SubmitButton>
                  </form>
                ) : null}
              </div>
              <p className="leading-7 text-slate-700">{comment.body}</p>
            </div>
            </StaggerItem>
          ))}
        </Stagger>
      </FadeUp>
    </main>
  );
}
