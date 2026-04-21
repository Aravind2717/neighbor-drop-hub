// Generic data access layer over Supabase
// Reusable CRUD helpers for any table.
import { supabase } from "@/integrations/supabase/client";
import type { Database } from "@/integrations/supabase/types";

export type TableName = keyof Database["public"]["Tables"];

export interface QueryOptions {
  select?: string;
  filters?: Array<{ column: string; op: "eq" | "neq" | "gt" | "gte" | "lt" | "lte" | "ilike" | "in"; value: unknown }>;
  orderBy?: { column: string; ascending?: boolean };
  limit?: number;
  offset?: number;
}

const applyOptions = (q: any, opts: QueryOptions = {}) => {
  if (opts.filters) {
    for (const f of opts.filters) {
      // @ts-expect-error dynamic operator
      q = q[f.op](f.column, f.value);
    }
  }
  if (opts.orderBy) q = q.order(opts.orderBy.column, { ascending: opts.orderBy.ascending ?? true });
  if (typeof opts.limit === "number") {
    const from = opts.offset ?? 0;
    q = q.range(from, from + opts.limit - 1);
  }
  return q;
};

export async function getAll<T = any>(table: TableName, opts: QueryOptions = {}): Promise<T[]> {
  const q = applyOptions((supabase.from(table) as any).select(opts.select ?? "*"), opts);
  const { data, error } = await q;
  if (error) {
    console.error(`[db.getAll:${table}]`, error);
    throw error;
  }
  return (data ?? []) as T[];
}

export async function getById<T = any>(table: TableName, id: string, select = "*"): Promise<T | null> {
  const { data, error } = await (supabase.from(table) as any).select(select).eq("id", id).maybeSingle();
  if (error) {
    console.error(`[db.getById:${table}]`, error);
    throw error;
  }
  return (data as T) ?? null;
}

export async function createRecord<T = any>(table: TableName, payload: Record<string, any>): Promise<T> {
  const { data, error } = await (supabase.from(table) as any).insert(payload).select().single();
  if (error) {
    console.error(`[db.createRecord:${table}]`, error);
    throw error;
  }
  return data as T;
}

export async function updateRecord<T = any>(table: TableName, id: string, patch: Record<string, any>): Promise<T> {
  const { data, error } = await (supabase.from(table) as any).update(patch).eq("id", id).select().single();
  if (error) {
    console.error(`[db.updateRecord:${table}]`, error);
    throw error;
  }
  return data as T;
}

export async function deleteRecord(table: TableName, id: string): Promise<void> {
  const { error } = await (supabase.from(table) as any).delete().eq("id", id);
  if (error) {
    console.error(`[db.deleteRecord:${table}]`, error);
    throw error;
  }
}

export async function countRows(table: TableName, opts: QueryOptions = {}): Promise<number> {
  let q = (supabase.from(table) as any).select("*", { count: "exact", head: true });
  if (opts.filters) for (const f of opts.filters) q = q[f.op](f.column, f.value);
  const { count, error } = await q;
  if (error) {
    console.error(`[db.countRows:${table}]`, error);
    throw error;
  }
  return count ?? 0;
}
