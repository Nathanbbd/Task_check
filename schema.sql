-- À exécuter une fois dans Supabase : SQL Editor > New query > coller > Run.
-- Une ligne par élément de l'appli (tâche, routine, journée, réglages), privée à son propriétaire.

create table if not exists public.items (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  id      text not null,
  data    jsonb not null,
  upd     bigint not null default 0,
  primary key (user_id, id)
);

alter table public.items enable row level security;

-- Les nouveaux projets Supabase n'ouvrent plus les tables par défaut : on autorise les comptes connectés.
grant select, insert, update, delete on public.items to authenticated;
revoke all on public.items from anon;

drop policy if exists "items_select_own" on public.items;
drop policy if exists "items_insert_own" on public.items;
drop policy if exists "items_update_own" on public.items;
drop policy if exists "items_delete_own" on public.items;

create policy "items_select_own" on public.items for select using (auth.uid() = user_id);
create policy "items_insert_own" on public.items for insert with check (auth.uid() = user_id);
create policy "items_update_own" on public.items for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
create policy "items_delete_own" on public.items for delete using (auth.uid() = user_id);

-- Synchro en direct entre l'ordinateur et le téléphone
alter table public.items replica identity full;
do $$ begin
  alter publication supabase_realtime add table public.items;
exception when duplicate_object then null;
end $$;
