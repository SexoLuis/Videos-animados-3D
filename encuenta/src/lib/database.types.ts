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
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: Record<string, never>;
    CompositeTypes: Record<string, never>;
  };
};
