import { z } from 'zod';
export const listQuery = z.object({
  page: z.coerce.number().int().min(1).default(1),
  pageSize: z.coerce.number().int().min(1).max(100).default(10),
  status: z.string().transform((s) => s.split(','))
    .pipe(z.array(z.enum(['open', 'in_progress', 'resolved', 'closed']))).optional(),
  priority: z.enum(['low', 'medium', 'high']).optional(),
  assignee: z.coerce.number().int().positive().optional(),
  search: z.string().trim().max(100).optional(),
  sortField: z.enum(['id', 'createdAt', 'priority', 'status', 'title']).default('createdAt'),
  sortDirection: z.enum(['asc', 'desc']).default('desc'),
});
export type ListQuery = z.infer<typeof listQuery>;
