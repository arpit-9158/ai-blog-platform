import { createClient } from "@/lib/supabase/server";
import type { CommentWithAuthor, Post, PostWithAuthor, Profile } from "@/lib/types";

export const POSTS_PER_PAGE = 6;

function isMissingTableError(error: { message?: string; code?: string }) {
  return error.code === "PGRST205" || error.message?.includes("Could not find the table");
}

function cleanSearchTerm(term: string) {
  return term.trim().replace(/[%_,]/g, " ").replace(/\s+/g, " ");
}

async function attachAuthors(posts: Post[]): Promise<PostWithAuthor[]> {
  if (posts.length === 0) {
    return [];
  }

  const supabase = await createClient();
  const authorIds = [...new Set(posts.map((post) => post.author_id))];
  const postIds = posts.map((post) => post.id);

  const [{ data: profiles }, { data: comments }] = await Promise.all([
    supabase.from("profiles").select("id, full_name, role").in("id", authorIds),
    supabase.from("comments").select("post_id").in("post_id", postIds),
  ]);

  const profileMap = new Map((profiles ?? []).map((profile) => [profile.id, profile as Profile]));
  const countMap = new Map<string, number>();

  (comments ?? []).forEach((comment) => {
    countMap.set(comment.post_id, (countMap.get(comment.post_id) ?? 0) + 1);
  });

  return posts.map((post) => ({
    ...post,
    author: profileMap.get(post.author_id) ?? null,
    comment_count: countMap.get(post.id) ?? 0,
  }));
}

export async function getPosts({
  page,
  search,
}: {
  page: number;
  search: string;
}) {
  const supabase = await createClient();
  const safePage = Number.isFinite(page) && page > 0 ? page : 1;
  const from = (safePage - 1) * POSTS_PER_PAGE;
  const to = from + POSTS_PER_PAGE - 1;
  const cleanedSearch = cleanSearchTerm(search);

  let query = supabase
    .from("posts")
    .select("id, author_id, title, featured_image_url, body, summary, created_at, updated_at", {
      count: "exact",
    })
    .order("created_at", { ascending: false })
    .range(from, to);

  if (cleanedSearch) {
    query = query.or(`title.ilike.%${cleanedSearch}%,body.ilike.%${cleanedSearch}%`);
  }

  const { data, count, error } = await query;

  if (error) {
    if (isMissingTableError(error)) {
      return { posts: [], totalPages: 1, totalCount: 0, page: safePage, needsSetup: true };
    }

    throw new Error(error.message);
  }

  const posts = await attachAuthors((data ?? []) as Post[]);
  const totalPages = Math.max(1, Math.ceil((count ?? 0) / POSTS_PER_PAGE));

  return { posts, totalPages, totalCount: count ?? 0, page: safePage, needsSetup: false };
}

export async function getPostById(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("id, author_id, title, featured_image_url, body, summary, created_at, updated_at")
    .eq("id", id)
    .single();

  if (error || !data) {
    return null;
  }

  const [post] = await attachAuthors([data as Post]);
  return post;
}

export async function getPostComments(postId: string): Promise<CommentWithAuthor[]> {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("comments")
    .select("id, post_id, author_id, body, created_at")
    .eq("post_id", postId)
    .order("created_at", { ascending: true });

  if (error || !data?.length) {
    return [];
  }

  const authorIds = [...new Set(data.map((comment) => comment.author_id))];
  const { data: profiles } = await supabase
    .from("profiles")
    .select("id, full_name, role")
    .in("id", authorIds);

  const profileMap = new Map((profiles ?? []).map((profile) => [profile.id, profile as Profile]));

  return data.map((comment) => ({
    ...comment,
    author: profileMap.get(comment.author_id) ?? null,
  })) as CommentWithAuthor[];
}

export async function getAuthorPosts(authorId: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("id, author_id, title, featured_image_url, body, summary, created_at, updated_at")
    .eq("author_id", authorId)
    .order("updated_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return attachAuthors((data ?? []) as Post[]);
}

export async function getAllPostsForAdmin() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .select("id, author_id, title, featured_image_url, body, summary, created_at, updated_at")
    .order("updated_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return attachAuthors((data ?? []) as Post[]);
}

export async function getAllCommentsForAdmin() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("comments")
    .select("id, post_id, author_id, body, created_at")
    .order("created_at", { ascending: false })
    .limit(100);

  if (error || !data?.length) {
    return [];
  }

  const authorIds = [...new Set(data.map((comment) => comment.author_id))];
  const { data: profiles } = await supabase
    .from("profiles")
    .select("id, full_name, role")
    .in("id", authorIds);

  const profileMap = new Map((profiles ?? []).map((profile) => [profile.id, profile as Profile]));

  return data.map((comment) => ({
    ...comment,
    author: profileMap.get(comment.author_id) ?? null,
  })) as CommentWithAuthor[];
}
