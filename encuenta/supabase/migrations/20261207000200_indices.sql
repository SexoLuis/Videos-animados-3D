-- Índices para llaves foráneas usadas en saldos (reservas y metas por cuenta)
-- y en borrados en cascada. Las llaves a la tabla de monedas no los necesitan.
create index if not exists reservations_account_idx on public.reservations (account_id);
create index if not exists reservations_transaction_idx on public.reservations (transaction_id) where transaction_id is not null;
create index if not exists savings_goals_account_idx on public.savings_goals (account_id);
create index if not exists goal_contributions_user_idx on public.goal_contributions (user_id);
create index if not exists planned_item_skips_user_idx on public.planned_item_skips (user_id);
create index if not exists planned_items_account_idx on public.planned_items (account_id) where account_id is not null;
create index if not exists planned_items_debt_idx on public.planned_items (debt_id) where debt_id is not null;
