import { notFound } from "next/navigation";
import { PostForm } from "@/components/post-form";
import { FadeUp } from "@/components/motion-primitives";
import { requireRole } from "@/lib/auth";
import { getPostById } from "@/lib/posts";

export default async function AdminEditPostPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  await requireRole(["admin"]);
  const { id } = await params;
  const post = await getPostById(id);

  if (!post) {
    notFound();
  }

  return (
    <main className="section-shell flex-1 py-10">
      <FadeUp className="mx-auto mb-8 max-w-3xl">
        <p className="eyebrow">Admin edit</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950">{post.title}</h1>
        <p className="mt-3 leading-7 text-slate-600">
          Admin changes apply globally and preserve the same post workflow.
        </p>
      </FadeUp>
      <FadeUp className="mx-auto max-w-3xl" delay={0.08}>
        <PostForm post={post} />
      </FadeUp>
    </main>
  );
}
