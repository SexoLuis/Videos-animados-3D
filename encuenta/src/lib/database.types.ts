/**
 * Tipos de la base de datos (escritos a mano a partir de supabase/migrations).
 * Cuando el proyecto esté vinculado se pueden regenerar con:
 *   npx supabase gen types typescript --project-id <id> > src/lib/database.types.ts
 */
export type Json = string | number | boolean | null | { [key: string]: Json } | Json[];

type Table<Row, Insert, Update = Partial<Insert>> = {
  Row: Row;
  Insert: Insert;
  Update: Update;
  Relationships: [];
};

export type ProfileRow = {
  id: string;
  full_name: string | null;
  primary_currency: string;
  country_code: string | null;
  timezone: string;
  locale: string;
  planning_mode: "progresivo" | "completo" | "mixto";
  upcoming_window_days: number;
  theme: "system" | "light" | "dark";
  onboarded_at: string | null;
  created_at: string;
  updated_at: string;
};

export type FinancialAccountRow = {
  id: string;
  user_id: string;
  name: string;
  kind: "efectivo" | "banco" | "ahorro" | "digital" | "otro";
  currency: string;
  opening_balance_minor: number;
  is_archived: boolean;
  created_at: string;
  updated_at: string;
};

export type ActivityLogRow = {
  id: number;
  user_id: string;
  entity: string;
  entity_id: string | null;
  action: "crear" | "actualizar" | "eliminar";
  summary: Json;
  created_at: string;
};

export type PlannedItemRow = {
  id: string;
  user_id: string;
  direction: "pago" | "ingreso";
  name: string;
  category: string;
  amount_minor: number;
  currency: string;
  frequency: "unica" | "semanal" | "cada_2_semanas" | "quincenal" | "mensual" | "anual";
  start_on: string;
  end_on: string | null;
  account_id: string | null;
  priority: "alta" | "media" | "baja";
  is_essential: boolean;
  is_active: boolean;
  notes: string | null;
  created_at: string;
  updated_at: string;
};

export type PlannedItemSkipRow = { item_id: string; due_on: string; user_id: string; created_at: string };

export type TransactionRow = {
  id: string;
  user_id: string;
  account_id: string;
  kind: "ingreso" | "gasto" | "ajuste";
  amount_minor: number;
  currency: string;
  occurred_on: string;
  category: string;
  description: string | null;
  planned_item_id: string | null;
  due_on: string | null;
  created_at: string;
};

export type ReservationRow = {
  id: string;
  user_id: string;
  account_id: string;
  planned_item_id: string;
  due_on: string;
  amount_minor: number;
  currency: string;
  status: "activa" | "liberada" | "pagada";
  transaction_id: string | null;
  created_at: string;
  updated_at: string;
};

export type AccountBalanceRow = {
  id: string;
  user_id: string;
  name: string;
  kind: FinancialAccountRow["kind"];
  currency: string;
  is_archived: boolean;
  opening_balance_minor: number;
  balance_minor: number;
  reserved_minor: number;
  created_at: string;
  /** Gastos con fecha futura: aún no tocan el saldo, pero comprometen dinero. */
  scheduled_out_minor: number;
  /** Ingresos con fecha futura: no cuentan hasta su día. */
  scheduled_in_minor: number;
};

type Owned<Row> = Omit<Row, "id" | "user_id" | "created_at" | "updated_at"> & { id?: string; user_id?: string };

export type CurrencyRow = { code: string; name_es: string; symbol: string; decimals: number; is_enabled: boolean };

export type Database = {
  public: {
    Tables: {
      currencies: Table<CurrencyRow, CurrencyRow>;
      profiles: Table<ProfileRow, Partial<ProfileRow> & { id: string }>;
      financial_accounts: Table<
        FinancialAccountRow,
        Omit<FinancialAccountRow, "id" | "user_id" | "created_at" | "updated_at" | "is_archived"> & {
          id?: string;
          user_id?: string;
          is_archived?: boolean;
        }
      >;
      activity_log: Table<ActivityLogRow, never, never>;
      planned_items: Table<
        PlannedItemRow,
        Omit<Owned<PlannedItemRow>, "priority" | "is_essential" | "is_active" | "end_on" | "account_id" | "notes"> &
          Partial<Pick<PlannedItemRow, "priority" | "is_essential" | "is_active" | "end_on" | "account_id" | "notes">>
      >;
      planned_item_skips: Table<PlannedItemSkipRow, { item_id: string; due_on: string; user_id?: string }, never>;
      transactions: Table<
        TransactionRow,
        Omit<Owned<TransactionRow>, "description" | "planned_item_id" | "due_on"> &
          Partial<Pick<TransactionRow, "description" | "planned_item_id" | "due_on">>,
        never
      >;
      reservations: Table<ReservationRow, never, never>;
    };
    Views: {
      account_balances: { Row: AccountBalanceRow; Relationships: [] };
    };
    Functions: {
      set_reservation: {
        Args: { p_item_id: string; p_due_on: string; p_account_id: string; p_amount_minor: number };
        Returns: string | null;
      };
      settle_planned_item: {
        Args: { p_item_id: string; p_due_on: string; p_account_id: string; p_amount_minor: number; p_occurred_on: string };
        Returns: string;
      };
      apply_reservation_plan: {
        Args: { p_account_id: string; p_lines: { item_id: string; due_on: string; add_minor: number }[] };
        Returns: number;
      };
      adjust_account_balance: {
        Args: { p_account_id: string; p_new_balance_minor: number; p_on: string };
        Returns: string | null;
      };
    };
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
