create type public.app_role as enum ('admin', 'author', 'viewer');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null,
  role public.app_role not null default 'viewer',
  created_at timestamptz not null default now()
);

create table public.posts (
  id uuid primary key default gen_random_uuid(),
  author_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  featured_image_url text,
  body text not null,
  summary text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.comments (
  id uuid primary key default gen_random_uuid(),
  post_id uuid not null references public.posts(id) on delete cascade,
  author_id uuid not null references public.profiles(id) on delete cascade,
  body text not null,
  created_at timestamptz not null default now()
);

create or replace function public.touch_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

create trigger posts_touch_updated_at
before update on public.posts
for each row execute function public.touch_updated_at();

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  requested_role text;
begin
  requested_role := coalesce(new.raw_user_meta_data->>'role', 'viewer');

  insert into public.profiles (id, full_name, role)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data->>'full_name', ''), split_part(new.email, '@', 1)),
    case
      when requested_role in ('author', 'viewer') then requested_role::public.app_role
      else 'viewer'::public.app_role
    end
  );

  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

create or replace function public.is_admin(user_id uuid)
returns boolean
language sql
security definer
set search_path = public
stable
as $$
  select exists (
    select 1
    from public.profiles
    where id = user_id and role = 'admin'
  );
$$;

alter table public.profiles enable row level security;
alter table public.posts enable row level security;
alter table public.comments enable row level security;

create policy "Profiles are readable"
on public.profiles for select
using (true);

create policy "Admins can update profiles"
on public.profiles for update
using (public.is_admin(auth.uid()))
with check (public.is_admin(auth.uid()));

create policy "Posts are readable"
on public.posts for select
using (true);

create policy "Authors can create posts"
on public.posts for insert
with check (
  author_id = auth.uid()
  and exists (
    select 1 from public.profiles
    where id = auth.uid() and role in ('author', 'admin')
  )
);

create policy "Authors and admins can update posts"
on public.posts for update
using (author_id = auth.uid() or public.is_admin(auth.uid()))
with check (author_id = auth.uid() or public.is_admin(auth.uid()));

create policy "Authors and admins can delete posts"
on public.posts for delete
using (author_id = auth.uid() or public.is_admin(auth.uid()));

create policy "Comments are readable"
on public.comments for select
using (true);

create policy "Signed in users can comment"
on public.comments for insert
with check (
  author_id = auth.uid()
  and exists (select 1 from public.profiles where id = auth.uid())
);

create policy "Users can update their own comments"
on public.comments for update
using (author_id = auth.uid() or public.is_admin(auth.uid()))
with check (author_id = auth.uid() or public.is_admin(auth.uid()));

create policy "Users and admins can delete comments"
on public.comments for delete
using (author_id = auth.uid() or public.is_admin(auth.uid()));

create index posts_author_id_idx on public.posts(author_id);
create index posts_created_at_idx on public.posts(created_at desc);
create index posts_title_body_idx on public.posts using gin (to_tsvector('english', title || ' ' || body));
create index comments_post_id_idx on public.comments(post_id);
