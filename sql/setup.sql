create extension if not exists pgcrypto;
do $$ begin create type public.user_role as enum('user','admin'); exception when duplicate_object then null; end $$;
do $$ begin create type public.listing_type as enum('land','building','vehicle'); exception when duplicate_object then null; end $$;
create table if not exists public.profiles(id uuid primary key references auth.users(id) on delete cascade,full_name text,role public.user_role not null default 'user',is_active boolean not null default true,created_at timestamptz not null default now());
create table if not exists public.listings(id uuid primary key default gen_random_uuid(),title text not null,description text,listing_type public.listing_type not null,price numeric(16,2) not null default 0,dzongkhag text,gewog text,village text,phone text,status text not null default 'active' check(status in('active','draft','sold')),details jsonb not null default '{}',created_by uuid references public.profiles(id),created_at timestamptz not null default now());
create table if not exists public.listing_media(id uuid primary key default gen_random_uuid(),listing_id uuid not null references public.listings(id) on delete cascade,media_type text not null check(media_type in('image','video')),storage_path text not null,public_url text not null,original_name text,sort_order int default 0,created_at timestamptz default now());
create table if not exists public.announcements(id uuid primary key default gen_random_uuid(),title text not null,body text,published boolean default false,published_at timestamptz default now());
create table if not exists public.jobs(id uuid primary key default gen_random_uuid(),title text not null,description text,location text,deadline date,published boolean default false,created_at timestamptz default now());
create table if not exists public.team_members(id uuid primary key default gen_random_uuid(),name text not null,position text,bio text,active boolean default true,sort_order int default 0);
insert into storage.buckets(id,name,public,file_size_limit,allowed_mime_types) values('listing-media','listing-media',true,52428800,array['image/jpeg','image/png','image/webp','video/mp4','video/webm','video/quicktime']) on conflict(id) do update set public=true,file_size_limit=excluded.file_size_limit,allowed_mime_types=excluded.allowed_mime_types;
alter table public.listings enable row level security; alter table public.listing_media enable row level security;
drop policy if exists "public listings" on public.listings; create policy "public listings" on public.listings for select to anon,authenticated using(status in('active','sold'));
drop policy if exists "public media" on public.listing_media; create policy "public media" on public.listing_media for select to anon,authenticated using(true);
drop policy if exists "public storage" on storage.objects; create policy "public storage" on storage.objects for select to public using(bucket_id='listing-media');

-- Explicit Data API privileges.
-- Required for projects that do not automatically expose new tables.

grant usage on schema public
to anon, authenticated, service_role;

grant select
on table
    public.listings,
    public.listing_media,
    public.announcements,
    public.jobs,
    public.team_members
to anon, authenticated;

grant select, insert, update, delete
on table
    public.profiles,
    public.listings,
    public.listing_media,
    public.announcements,
    public.jobs,
    public.team_members
to service_role;

revoke all
on table public.profiles
from anon, authenticated;

grant usage, select
on all sequences in schema public
to service_role;

grant usage on schema public
to anon, authenticated, service_role;

grant select
on table
    public.listings,
    public.listing_media,
    public.announcements,
    public.jobs,
    public.team_members
to anon, authenticated;

grant select, insert, update, delete
on table
    public.profiles,
    public.listings,
    public.listing_media,
    public.announcements,
    public.jobs,
    public.team_members
to service_role;

revoke all
on table public.profiles
from anon, authenticated;

grant usage, select
on all sequences in schema public
to service_role;