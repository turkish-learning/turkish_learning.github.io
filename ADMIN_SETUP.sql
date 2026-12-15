-- Настройка безопасного доступа к админ-панели.
-- Выполняйте в Supabase Dashboard -> SQL Editor только в своём проекте.

create table if not exists public.admin_users (
  user_id uuid primary key references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.admin_users enable row level security;
revoke all on table public.admin_users from anon, authenticated;
grant select on table public.admin_users to authenticated;

-- Пользователь может увидеть только свою запись в списке администраторов.
drop policy if exists "Admins can see own admin record" on public.admin_users;
create policy "Admins can see own admin record"
  on public.admin_users for select to authenticated
  using (user_id = auth.uid());

create or replace function public.is_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1 from public.admin_users au where au.user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to authenticated;

-- Разрешить чтение профилей только администратору через эту дополнительную политику.
-- Существующие политики не удаляются автоматически; проверьте их отдельно перед публикацией сайта.
drop policy if exists "Admins can read profiles" on public.profiles;
create policy "Admins can read profiles"
  on public.profiles for select to authenticated
  using (public.is_admin());

-- ВАЖНО: после выполнения SQL добавьте свой user_id в admin_users.
-- Сначала зарегистрируйтесь и подтвердите email, затем откройте Authentication -> Users,
-- скопируйте UUID своей учётной записи и выполните запрос ниже, заменив UUID:
-- insert into public.admin_users (user_id) values ('ВАШ-UUID') on conflict do nothing;
