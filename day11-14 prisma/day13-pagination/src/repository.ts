import { Prisma } from '@prisma/client';
import { prisma } from './db';
import { TicketRepo } from './types';

export const repo: TicketRepo = {
  list: async (q) => {
    const where: Prisma.TicketWhereInput = {
      status: q.status ? { in: q.status } : undefined,
      priority: q.priority,
      title: q.search ? { contains: q.search, mode: 'insensitive' } : undefined,
      assignments: q.assignee ? { some: { userId: q.assignee, unassignedAt: null } } : undefined,
    };
    const [rows, total] = await prisma.$transaction([
      prisma.ticket.findMany({
        where,
        orderBy: [{ [q.sortField]: q.sortDirection }, { id: 'asc' }],
        skip: (q.page - 1) * q.pageSize,
        take: q.pageSize,
      }),
      prisma.ticket.count({ where }),
    ]);
    return { rows, total };
  },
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
