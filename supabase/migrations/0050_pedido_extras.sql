-- Un segundo challenge en el mismo pago (oferta de la página de pago, -10 %).
-- El webhook da acceso al de la oferta y a los de esta lista.
alter table public.orders
  add column if not exists extra_challenges text[] not null default '{}';
