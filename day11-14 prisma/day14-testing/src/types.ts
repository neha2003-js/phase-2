import { ListQuery } from './query';
export type TicketInput = { customerId: number; categoryId: number; title: string; priority: string };
export type TicketPatch = { title?: string; priority?: string; status?: string };
export interface TicketRepo {
  list(q: ListQuery): Promise<{ rows: unknown[]; total: number }>;
  get(id: number): Promise<unknown | null>;
  create(input: TicketInput): Promise<unknown>;
  update(id: number, patch: TicketPatch): Promise<unknown | null>;
  remove(id: number): Promise<boolean>;
  ping(): Promise<unknown>;
}
