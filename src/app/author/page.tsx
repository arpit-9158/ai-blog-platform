import Link from "next/link";
import { FileText, Plus, Trash2 } from "lucide-react";
import { deletePostAction } from "@/app/actions/posts";
import { FadeUp, MotionStat, Stagger, StaggerItem } from "@/components/motion-primitives";
import { SubmitButton } from "@/components/submit-button";
import { requireRole } from "@/lib/auth";
import { getAuthorPosts } from "@/lib/posts";
import { formatDate } from "@/lib/utils";

export default async function AuthorDashboardPage() {
  const profile = await requireRole(["author", "admin"]);
  const posts = await getAuthorPosts(profile.id);

  return (
    <main className="section-shell flex-1 py-10">
      <FadeUp className="mb-8 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow">Author workspace</p>
          <h1 className="mt-2 text-3xl font-semibold text-slate-950">Your posts</h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            Draft, publish, edit, and review your AI-summarized articles from one focused desk.
          </p>
        </div>
        <Link className="primary-button" href="/author/posts/new">
          <Plus className="size-4" />
          New post
        </Link>
      </FadeUp>

      <div className="mb-8 grid gap-4 sm:grid-cols-3">
        <MotionStat className="stat-card">
          <p className="text-2xl font-semibold text-slate-950">{posts.length}</p>
          <p className="text-sm text-slate-500">owned posts</p>
        </MotionStat>
        <MotionStat className="stat-card" delay={0.06}>
          <p className="text-2xl font-semibold text-slate-950">{profile.role}</p>
          <p className="text-sm text-slate-500">current role</p>
        </MotionStat>
        <MotionStat className="stat-card" delay={0.12}>
          <p className="text-2xl font-semibold text-slate-950">Gemini</p>
          <p className="text-sm text-slate-500">summary automation</p>
        </MotionStat>
      </div>

      <FadeUp className="page-panel p-4 sm:p-5" delay={0.08}>
        <div className="mb-4 flex items-center gap-2 border-b border-slate-200 pb-4">
          <FileText className="size-5 text-teal-700" />
          <h2 className="text-lg font-semibold text-slate-950">Content library</h2>
        </div>
        <Stagger className="space-y-4">
        {posts.map((post) => (
          <StaggerItem key={post.id}>
          <article className="row-card">
            <div>
              <h3 className="text-lg font-semibold text-slate-950">{post.title}</h3>
              <p className="mt-1 line-clamp-1 text-sm text-slate-600">{post.summary}</p>
              <p className="mt-2 text-xs font-semibold uppercase tracking-[0.08em] text-slate-400">
                Updated {formatDate(post.updated_at)}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <Link className="secondary-button" href={`/posts/${post.id}`}>
                View
              </Link>
              <Link className="secondary-button" href={`/author/posts/${post.id}/edit`}>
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

          {posts.length === 0 ? (
            <div className="empty-state">
              <p className="font-semibold text-slate-800">No posts yet.</p>
              <p className="mt-2 text-sm">Create your first article and let Gemini draft the summary.</p>
            </div>
          ) : null}
        </Stagger>
      </FadeUp>
    </main>
  );
}
