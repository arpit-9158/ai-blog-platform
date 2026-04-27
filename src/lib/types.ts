export type AppRole = "admin" | "author" | "viewer";

export type Profile = {
  id: string;
  full_name: string;
  role: AppRole;
  created_at: string;
};

export type Post = {
  id: string;
  author_id: string;
  title: string;
  featured_image_url: string | null;
  body: string;
  summary: string;
  created_at: string;
  updated_at: string;
};

export type Comment = {
  id: string;
  post_id: string;
  author_id: string;
  body: string;
  created_at: string;
};

export type PostWithAuthor = Post & {
  author: Pick<Profile, "id" | "full_name" | "role"> | null;
  comment_count?: number;
};

export type CommentWithAuthor = Comment & {
  author: Pick<Profile, "id" | "full_name" | "role"> | null;
};

export type ActionState = {
  status: "idle" | "error" | "success";
  message: string;
};

export const initialActionState: ActionState = {
  status: "idle",
  message: "",
};
