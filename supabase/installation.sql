-- Cahier de l'apprentissage · Électricien : comptes en ligne
-- À coller une seule fois dans Supabase : SQL Editor > New query > Run.
-- Ce fichier ne contient aucun secret.

-- Une ligne par compte : la progression (data) et la version complète (premium)
create table if not exists public.profils (
  id uuid primary key references auth.users (id) on delete cascade,
  data jsonb not null default '{}'::jsonb,
  maj timestamptz not null default now(),
  premium boolean not null default false
);

-- Chacun ne voit et ne modifie que sa propre ligne
alter table public.profils enable row level security;
drop policy if exists "lire son profil" on public.profils;
drop policy if exists "creer son profil" on public.profils;
drop policy if exists "modifier son profil" on public.profils;
create policy "lire son profil" on public.profils for select to authenticated using ((select auth.uid()) = id);
create policy "creer son profil" on public.profils for insert to authenticated with check ((select auth.uid()) = id);
create policy "modifier son profil" on public.profils for update to authenticated
  using ((select auth.uid()) = id) with check ((select auth.uid()) = id);

-- L'appli peut écrire la progression, jamais la colonne premium (seulement toi, depuis Supabase)
revoke all on public.profils from anon, authenticated;
grant select on public.profils to authenticated;
grant insert (id, data) on public.profils to authenticated;
grant update (id, data) on public.profils to authenticated;

-- Date de mise à jour posée par le serveur (sert à repérer les changements faits sur un autre appareil)
create or replace function public.profils_maj() returns trigger
language plpgsql set search_path = '' as $$
begin
  new.maj := now();
  return new;
end $$;
drop trigger if exists profils_maj on public.profils;
create trigger profils_maj before insert or update on public.profils
  for each row execute function public.profils_maj();

-- Suppression de son propre compte depuis l'appli (RGPD)
create or replace function public.supprimer_mon_compte() returns void
language sql security definer set search_path = '' as $$
  delete from auth.users where id = (select auth.uid());
$$;
revoke all on function public.supprimer_mon_compte() from public, anon;
grant execute on function public.supprimer_mon_compte() to authenticated;
