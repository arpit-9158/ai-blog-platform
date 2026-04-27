import { notFound, redirect } from "next/navigation";
import { PostForm } from "@/components/post-form";
import { FadeUp } from "@/components/motion-primitives";
import { canManagePost, requireRole } from "@/lib/auth";
import { getPostById } from "@/lib/posts";

export default async function EditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const profile = await requireRole(["author", "admin"]);
  const { id } = await params;
  const post = await getPostById(id);

  if (!post) {
    notFound();
  }

  if (!canManagePost(profile, post.author_id)) {
    redirect("/author");
  }

  return (
    <main className="section-shell flex-1 py-10">
      <FadeUp className="mx-auto mb-8 max-w-3xl">
        <p className="eyebrow">Edit post</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950">{post.title}</h1>
        <p className="mt-3 leading-7 text-slate-600">
          Updating the title or body refreshes the stored AI summary.
        </p>
      </FadeUp>
      <FadeUp className="mx-auto max-w-3xl" delay={0.08}>
        <PostForm post={post} />
      </FadeUp>
    </main>
  );
}
