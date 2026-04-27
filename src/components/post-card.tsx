import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MessageCircle, Sparkles } from "lucide-react";
import { MotionArticle } from "@/components/motion-primitives";
import type { PostWithAuthor } from "@/lib/types";
import { formatDate } from "@/lib/utils";

export function PostCard({ post }: { post: PostWithAuthor }) {
  return (
    <MotionArticle className="card card-hover group flex h-full flex-col overflow-hidden">
      <Link className="block" href={`/posts/${post.id}`}>
        <div className="relative aspect-[16/9] overflow-hidden bg-slate-200">
          {post.featured_image_url ? (
            <Image
              alt=""
              className="object-cover transition duration-500 group-hover:scale-105"
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              src={post.featured_image_url}
              unoptimized
            />
          ) : (
            <div className="flex h-full items-center justify-center bg-[linear-gradient(135deg,#0f172a,#0f766e_55%,#f59e0b)] text-sm font-semibold text-white">
              <Sparkles className="mr-2 size-5" />
              AI Summary Ready
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/45 to-transparent" />
        </div>
      </Link>

      <div className="flex flex-1 flex-col space-y-4 p-5">
        <div className="space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.08em] text-teal-700">
            {post.author?.full_name ?? "Unknown author"} · {formatDate(post.created_at)}
          </p>
          <Link href={`/posts/${post.id}`}>
            <h2 className="text-xl font-semibold leading-snug text-slate-950 group-hover:text-teal-800">
              {post.title}
            </h2>
          </Link>
        </div>

        <p className="line-clamp-4 flex-1 text-sm leading-6 text-slate-600">{post.summary}</p>

        <div className="flex items-center justify-between border-t border-slate-200 pt-4">
          <Link className="flex items-center gap-1 text-sm font-semibold text-teal-800 hover:text-teal-950" href={`/posts/${post.id}`}>
            Read post
            <ArrowRight className="size-4 transition group-hover:translate-x-0.5" />
          </Link>
          <span className="flex items-center gap-1 rounded-full bg-slate-100 px-2.5 py-1 text-sm text-slate-500">
            <MessageCircle className="size-4" />
            {post.comment_count ?? 0}
          </span>
        </div>
      </div>
    </MotionArticle>
  );
}
