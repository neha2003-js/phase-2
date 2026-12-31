import { listQuery } from '../src/query';
import { createService, NotFound } from '../src/service';
import { TicketRepo } from '../src/types';

const fake: TicketRepo = {
  list: async () => ({ rows: [], total: 21 }),
  get: async (id) => (id === 1 ? { id } : null),
  create: async (t) => t,
  update: async () => null,
  remove: async () => false,
  ping: async () => 1,
};
const service = createService(fake);

test('calculates total pages', async () => {
  expect((await service.list(listQuery.parse({}))).totalPages).toBe(3);
});
test('returns an existing ticket', async () => {
  await expect(service.get(1)).resolves.toEqual({ id: 1 });
});
test('get throws NotFound', async () => {
  await expect(service.get(2)).rejects.toThrow(NotFound);
});
test('update throws NotFound', async () => {
  await expect(service.update(2, {})).rejects.toThrow(NotFound);
});
test('remove throws NotFound', async () => {
  await expect(service.remove(2)).rejects.toThrow(NotFound);
});
