import { prisma } from './db';
import { TicketRepo } from './types';

export const repo: TicketRepo = {
  list: () => prisma.ticket.findMany({ orderBy: { id: 'asc' } }),
  get: (id) => prisma.ticket.findUnique({ where: { id } }),
  create: (data) => prisma.ticket.create({ data }),
  update: async (id, patch) => {
    const old = await prisma.ticket.findUnique({ where: { id } });
    if (!old) return null;
    const done = ['resolved', 'closed'].includes(patch.status ?? old.status);
    return prisma.ticket.update({ where: { id }, data: { ...patch, resolvedAt: done ? old.resolvedAt ?? new Date() : null } });
  },
  remove: async (id) => (await prisma.ticket.deleteMany({ where: { id } })).count > 0,
  ping: () => prisma.$queryRaw`SELECT 1`,
};
