import { PostForm } from "@/components/post-form";
import { FadeUp } from "@/components/motion-primitives";
import { requireRole } from "@/lib/auth";

export default async function NewPostPage() {
  await requireRole(["author", "admin"]);

  return (
    <main className="section-shell flex-1 py-10">
      <FadeUp className="mx-auto mb-8 max-w-3xl">
        <p className="eyebrow">Create post</p>
        <h1 className="mt-2 text-3xl font-semibold text-slate-950">New blog post</h1>
        <p className="mt-3 leading-7 text-slate-600">
          Write the full article once. Gemini will generate and store a concise summary when you
          publish.
        </p>
      </FadeUp>
      <FadeUp className="mx-auto max-w-3xl" delay={0.08}>
        <PostForm />
      </FadeUp>
    </main>
  );
}
