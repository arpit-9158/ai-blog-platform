import Link from "next/link";
import { MessageSquare, ShieldCheck, Trash2 } from "lucide-react";
import { deleteCommentAction, deletePostAction } from "@/app/actions/posts";
import { FadeUp, MotionStat, Stagger, StaggerItem } from "@/components/motion-primitives";
import { SubmitButton } from "@/components/submit-button";
import { requireRole } from "@/lib/auth";
import { getAllCommentsForAdmin, getAllPostsForAdmin } from "@/lib/posts";
import { formatDate } from "@/lib/utils";

export default async function AdminPage() {
  await requireRole(["admin"]);
  const [posts, comments] = await Promise.all([getAllPostsForAdmin(), getAllCommentsForAdmin()]);

  return (
    <main className="section-shell flex-1 py-10">
      <FadeUp className="mb-8">
        <p className="eyebrow">Admin console</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950">Manage content</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Moderate all posts and comments with centralized controls for a production-style workflow.
        </p>
      </FadeUp>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <MotionStat className="stat-card">
          <p className="text-2xl font-semibold text-slate-950">{posts.length}</p>
          <p className="text-sm text-slate-500">total posts</p>
        </MotionStat>
        <MotionStat className="stat-card" delay={0.06}>
          <p className="text-2xl font-semibold text-slate-950">{comments.length}</p>
          <p className="text-sm text-slate-500">recent comments</p>
        </MotionStat>
        <MotionStat className="stat-card" delay={0.12}>
          <p className="text-2xl font-semibold text-slate-950">Admin</p>
          <p className="text-sm text-slate-500">full access</p>
        </MotionStat>
      </div>

      <FadeUp className="page-panel space-y-4 p-4 sm:p-5" delay={0.08}>
        <div className="flex items-center gap-2 border-b border-slate-200 pb-4">
          <ShieldCheck className="size-5 text-teal-700" />
          <h2 className="text-xl font-semibold text-slate-950">Posts</h2>
        </div>
        <Stagger className="space-y-4">
        {posts.map((post) => (
          <StaggerItem key={post.id}>
          <article className="row-card">
            <div>
              <h3 className="text-lg font-semibold text-slate-950">{post.title}</h3>
              <p className="mt-1 line-clamp-1 text-sm text-slate-600">{post.summary}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">
                {post.author?.full_name ?? "Unknown"} · {formatDate(post.updated_at)}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link className="secondary-button" href={`/posts/${post.id}`}>
                View
              </Link>
              <Link className="secondary-button" href={`/admin/posts/${post.id}/edit`}>
                Edit
              </Link>
              <form action={deletePostAction}>
                <input name="postId" type="hidden" value={post.id} />
                <SubmitButton className="danger-button" pendingLabel="Deleting...">
                  <Trash2 className="size-4" />
                  Delete
                </SubmitButton>
              </form>
            </div>
          </article>
          </StaggerItem>
        ))}
        {posts.length === 0 ? <div className="empty-state">No posts yet.</div> : null}
        </Stagger>
      </FadeUp>

      <FadeUp className="page-panel mt-10 space-y-4 p-4 sm:p-5" delay={0.12}>
        <div className="flex items-center gap-2 border-b border-slate-200 pb-4">
          <MessageSquare className="size-5 text-amber-500" />
          <h2 className="text-xl font-semibold text-slate-950">Recent comments</h2>
        </div>
        <Stagger className="space-y-4">
        {comments.map((comment) => (
          <StaggerItem key={comment.id}>
          <article className="row-card">
            <div>
              <p className="line-clamp-2 text-slate-800">{comment.body}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">
                {comment.author?.full_name ?? "Unknown"} · {formatDate(comment.created_at)}
              </p>
            </div>
            <form action={deleteCommentAction}>
              <input name="commentId" type="hidden" value={comment.id} />
              <input name="postId" type="hidden" value={comment.post_id} />
              <SubmitButton className="danger-button" pendingLabel="Deleting...">
                <Trash2 className="size-4" />
                Delete
              </SubmitButton>
            </form>
          </article>
          </StaggerItem>
        ))}
        {comments.length === 0 ? <div className="empty-state">No comments yet.</div> : null}
        </Stagger>
      </FadeUp>
    </main>
  );
}
