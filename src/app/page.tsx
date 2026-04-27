import {
  ArrowRight,
  BookMarked,
  Bot,
  CheckCircle2,
  Clock3,
  FileText,
  MessageSquare,
  Search,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { FadeUp, MotionStat, Stagger, StaggerItem } from "@/components/motion-primitives";
import { Pagination } from "@/components/pagination";
import { PostCard } from "@/components/post-card";
import { getPosts } from "@/lib/posts";

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; page?: string }>;
}) {
  const params = await searchParams;
  const search = params.q ?? "";
  const page = Number(params.page ?? "1");
  const { posts, totalPages, totalCount, needsSetup } = await getPosts({ page, search });

  return (
    <main className="flex-1 overflow-hidden">
      <section className="relative overflow-hidden border-b border-slate-200 bg-[#08111f] text-white">
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1800&q=80')",
            backgroundPosition: "center",
            backgroundSize: "cover",
          }}
        />
        <div className="absolute inset-0 bg-[linear-gradient(115deg,#060914_0%,rgba(8,17,31,0.95)_42%,rgba(8,99,101,0.74)_72%,rgba(245,99,72,0.58)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-[linear-gradient(180deg,rgba(255,255,255,0),#f7f9fc)]" />

        <div className="section-shell relative grid gap-10 py-12 sm:py-16 lg:grid-cols-[1.02fr_0.98fr] lg:items-center lg:py-20">
          <FadeUp className="space-y-7">
            <div className="pill w-fit border-white/20 bg-white/10 text-emerald-50 shadow-lg shadow-slate-950/20 backdrop-blur">
              <Sparkles className="size-4 text-[#ffd166]" />
              Gemini publishing suite
            </div>
            <div className="space-y-5">
              <h1 className="max-w-3xl text-5xl font-semibold leading-none text-white sm:text-7xl">
                AI Blog Desk
              </h1>
              <p className="max-w-3xl text-2xl font-semibold leading-tight text-[#f8fafc] sm:text-4xl">
                Shape rough notes into standout posts, summaries, and discussions.
              </p>
              <p className="max-w-2xl text-base leading-8 text-slate-200 sm:text-lg">
                A polished writing workspace with Supabase auth, role dashboards, moderated
                comments, fast search, pagination, and Gemini-powered summaries.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <a className="primary-button" href="#posts">
                Explore posts
                <ArrowRight className="size-4" />
              </a>
              <a className="secondary-button border-white/25 bg-white/10 text-white backdrop-blur hover:bg-white hover:text-slate-950" href="/signup">
                Start writing
              </a>
            </div>

            <div className="grid max-w-2xl gap-3 sm:grid-cols-3">
              <div className="hero-proof">
                <Clock3 className="size-4 text-[#ffd166]" />
                <span>Draft to summary in seconds</span>
              </div>
              <div className="hero-proof">
                <Users className="size-4 text-[#69e8d9]" />
                <span>Author and admin spaces</span>
              </div>
              <div className="hero-proof">
                <CheckCircle2 className="size-4 text-[#ff9f8b]" />
                <span>Comments kept tidy</span>
              </div>
            </div>
          </FadeUp>

          <FadeUp className="hero-console p-5 shadow-2xl shadow-slate-950/35 backdrop-blur" delay={0.12}>
            <div className="mb-5 flex items-center justify-between border-b border-white/10 pb-4">
              <div className="flex items-center gap-3">
                <span className="flex size-10 items-center justify-center rounded-lg bg-white text-[#0c1020]">
                  <Bot className="size-5" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-white">Publishing cockpit</p>
                  <p className="text-xs text-slate-300">Live AI workflow preview</p>
                </div>
              </div>
              <span className="rounded-full bg-[#69e8d9]/20 px-3 py-1 text-xs font-semibold text-[#bffbf4]">
                Active
              </span>
            </div>

            <div className="space-y-4">
              <div className="rounded-lg border border-white/10 bg-[#0e1728]/80 p-4">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <FileText className="size-4 text-[#ffd166]" />
                    Draft refined
                  </div>
                  <span className="text-xs font-semibold text-[#69e8d9]">92% ready</span>
                </div>
                <div className="space-y-2">
                  <div className="h-2 w-5/6 rounded-full bg-white/35" />
                  <div className="h-2 w-2/3 rounded-full bg-white/20" />
                  <div className="h-2 w-4/5 rounded-full bg-[#69e8d9]/45" />
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <div className="hero-metric">
                  <Sparkles className="mb-3 size-5 text-[#ffd166]" />
                  <p className="text-2xl font-semibold text-white">200w</p>
                  <p className="text-xs text-slate-300">summary generated</p>
                </div>
                <div className="hero-metric">
                  <ShieldCheck className="mb-3 size-5 text-[#69e8d9]" />
                  <p className="text-2xl font-semibold text-white">3 roles</p>
                  <p className="text-xs text-slate-300">admin, author, viewer</p>
                </div>
              </div>

              <div className="rounded-lg border border-white/10 bg-white/10 p-4">
                <div className="flex items-center gap-3">
                  <MessageSquare className="size-5 text-[#69e8d9]" />
                  <div>
                    <p className="text-sm font-semibold text-white">Comments moderated</p>
                    <p className="text-xs text-slate-300">Admin can manage discussions from one place.</p>
                  </div>
                </div>
              </div>
            </div>
          </FadeUp>
        </div>
      </section>

      <section className="section-shell relative py-12" id="posts">
        <FadeUp className="mb-8 grid gap-5 lg:grid-cols-[1fr_420px] lg:items-end">
          <div>
            <p className="eyebrow">Fresh from the desk</p>
            <h2 className="mt-2 text-3xl font-semibold text-slate-950 sm:text-4xl">Read AI-summarized posts</h2>
            <p className="mt-3 max-w-2xl leading-7 text-slate-600">
              Search by title or body content, scan concise summaries, and open full discussions.
            </p>
          </div>

          <form className="flex min-h-14 items-center rounded-lg border border-slate-200 bg-white px-3 shadow-xl shadow-slate-900/10">
            <Search className="size-5 text-slate-400" />
            <input
              className="min-w-0 flex-1 bg-transparent px-3 py-3 text-sm outline-none"
              defaultValue={search}
              name="q"
              placeholder="Search posts"
              type="search"
            />
            <button className="primary-button min-h-10 px-4 py-2" type="submit">
              Search
            </button>
          </form>
        </FadeUp>

        <div className="mb-8 grid gap-4 sm:grid-cols-3">
          <MotionStat className="stat-card">
            <BookMarked className="mb-3 size-5 text-[#ef6f5e]" />
            <p className="text-2xl font-semibold text-slate-950">{totalCount}</p>
            <p className="text-sm text-slate-500">published posts</p>
          </MotionStat>
          <MotionStat className="stat-card" delay={0.06}>
            <Sparkles className="mb-3 size-5 text-[#d99019]" />
            <p className="text-2xl font-semibold text-slate-950">Gemini</p>
            <p className="text-sm text-slate-500">AI summary engine</p>
          </MotionStat>
          <MotionStat className="stat-card" delay={0.12}>
            <ShieldCheck className="mb-3 size-5 text-teal-700" />
            <p className="text-2xl font-semibold text-slate-950">RBAC</p>
            <p className="text-sm text-slate-500">secure role access</p>
          </MotionStat>
        </div>

        {needsSetup ? (
          <section className="mb-8 rounded-lg border border-amber-300 bg-amber-50 p-5 text-amber-950 shadow-sm">
            <h2 className="mb-2 text-lg font-semibold">Database setup required</h2>
            <p className="leading-7">
              Supabase is connected, but the blog tables are not created yet. Open your Supabase
              project, go to SQL Editor, paste the contents of <code>supabase/schema.sql</code>, and
              run it once.
            </p>
          </section>
        ) : null}

        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-slate-950">Latest posts</h2>
          <p className="rounded-full bg-white px-3 py-1 text-sm font-medium text-slate-600 shadow-sm">
            {totalCount} results
          </p>
        </div>

        {posts.length ? (
          <Stagger className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <StaggerItem key={post.id}>
                <PostCard post={post} />
              </StaggerItem>
            ))}
          </Stagger>
        ) : (
          <div className="empty-state">
            <p className="font-semibold text-slate-800">No posts found.</p>
            <p className="mt-2 text-sm">Try another keyword or create the first article.</p>
          </div>
        )}

        <div className="mt-8">
          <Pagination page={Number.isFinite(page) && page > 0 ? page : 1} search={search} totalPages={totalPages} />
        </div>
      </section>
    </main>
  );
}
