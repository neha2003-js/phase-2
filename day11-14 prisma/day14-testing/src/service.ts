import { ListQuery } from './query';
import { TicketInput, TicketPatch, TicketRepo } from './types';
export class NotFound extends Error {}
const found = <T>(value: T | null) => {
  if (!value) throw new NotFound('Ticket not found');
  return value;
};
export const createService = (repo: TicketRepo) => ({
  list: async (q: ListQuery) => {
    const { rows, total } = await repo.list(q);
    return { data: rows, page: q.page, pageSize: q.pageSize, total, totalPages: Math.ceil(total / q.pageSize) };
  },
  get: async (id: number) => found(await repo.get(id)),
  create: (input: TicketInput) => repo.create(input),
  update: async (id: number, patch: TicketPatch) => found(await repo.update(id, patch)),
  remove: async (id: number) => { found(await repo.remove(id)); },
  health: () => repo.ping(),
});
export type Service = ReturnType<typeof createService>;
