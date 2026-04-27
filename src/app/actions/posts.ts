"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { canCreatePost, canManagePost, requireProfile } from "@/lib/auth";
import { generatePostSummary } from "@/lib/gemini";
import { getPostById } from "@/lib/posts";
import { createClient } from "@/lib/supabase/server";
import type { ActionState } from "@/lib/types";

function value(formData: FormData, key: string) {
  return String(formData.get(key) ?? "").trim();
}

type ValidatedPost =
  | { ok: true; title: string; featuredImageUrl: string | null; body: string }
  | { ok: false; error: string };

function validatePost(formData: FormData): ValidatedPost {
  const title = value(formData, "title");
  const featuredImageUrl = value(formData, "featuredImageUrl") || null;
  const body = value(formData, "body");

  if (title.length < 5) {
    return { ok: false, error: "Title must be at least 5 characters long." };
  }

  if (body.length < 80) {
    return { ok: false, error: "Body content must be at least 80 characters long." };
  }

  return { ok: true, title, featuredImageUrl, body };
}

export async function createPostAction(
  _state: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const profile = await requireProfile();

  if (!canCreatePost(profile)) {
    return { status: "error", message: "Only authors can create posts." };
  }

  const validated = validatePost(formData);

  if (!validated.ok) {
    return { status: "error", message: validated.error };
  }

  const summary = await generatePostSummary(validated.title, validated.body);
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("posts")
    .insert({
      author_id: profile.id,
      title: validated.title,
      featured_image_url: validated.featuredImageUrl,
      body: validated.body,
      summary,
    })
    .select("id")
    .single();

  if (error || !data) {
    return { status: "error", message: error?.message ?? "Post could not be created." };
  }

  revalidatePath("/");
  revalidatePath("/author");
  redirect(`/posts/${data.id}`);
}

export async function updatePostAction(
  _state: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const profile = await requireProfile();
  const postId = value(formData, "postId");
  const existingPost = await getPostById(postId);

  if (!existingPost || !canManagePost(profile, existingPost.author_id)) {
    return { status: "error", message: "You do not have permission to update this post." };
  }

  const validated = validatePost(formData);

  if (!validated.ok) {
    return { status: "error", message: validated.error };
  }

  const shouldRegenerateSummary =
    existingPost.title !== validated.title || existingPost.body !== validated.body;
  const summary = shouldRegenerateSummary
    ? await generatePostSummary(validated.title, validated.body)
    : existingPost.summary;

  const supabase = await createClient();
  const { error } = await supabase
    .from("posts")
    .update({
      title: validated.title,
      featured_image_url: validated.featuredImageUrl,
      body: validated.body,
      summary,
    })
    .eq("id", postId);

  if (error) {
    return { status: "error", message: error.message };
  }

  revalidatePath("/");
  revalidatePath(`/posts/${postId}`);
  revalidatePath("/author");
  revalidatePath("/admin");
  redirect(`/posts/${postId}`);
}

export async function deletePostAction(formData: FormData) {
  const profile = await requireProfile();
  const postId = value(formData, "postId");
  const existingPost = await getPostById(postId);

  if (!existingPost || !canManagePost(profile, existingPost.author_id)) {
    redirect("/");
  }

  const supabase = await createClient();
  await supabase.from("posts").delete().eq("id", postId);

  revalidatePath("/");
  revalidatePath("/author");
  revalidatePath("/admin");
  redirect(profile.role === "admin" ? "/admin" : "/author");
}

export async function createCommentAction(
  _state: ActionState,
  formData: FormData,
): Promise<ActionState> {
  const profile = await requireProfile();
  const postId = value(formData, "postId");
  const body = value(formData, "body");

  if (body.length < 3) {
    return { status: "error", message: "Comment must be at least 3 characters long." };
  }

  const supabase = await createClient();
  const { error } = await supabase.from("comments").insert({
    post_id: postId,
    author_id: profile.id,
    body,
  });

  if (error) {
    return { status: "error", message: error.message };
  }

  revalidatePath(`/posts/${postId}`);
  return { status: "success", message: "Comment added." };
}

export async function deleteCommentAction(formData: FormData) {
  const profile = await requireProfile();
  const commentId = value(formData, "commentId");
  const postId = value(formData, "postId");
  const supabase = await createClient();

  await supabase.from("comments").delete().eq("id", commentId);

  revalidatePath(`/posts/${postId}`);
  revalidatePath("/admin");
  redirect(profile.role === "admin" ? "/admin" : `/posts/${postId}`);
}
