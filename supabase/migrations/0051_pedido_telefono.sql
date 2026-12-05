-- El teléfono (opcional) que deja quien empieza a pagar en la página de pago.
-- Con el email, sirve para recuperar a quien no termina la compra.
alter table public.orders
  add column if not exists phone text;
