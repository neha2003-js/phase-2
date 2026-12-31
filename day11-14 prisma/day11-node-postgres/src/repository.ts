import { pool } from './db';
import { TicketRepo } from './types';

const cols = `id, customer_id AS "customerId", category_id AS "categoryId", title, priority, status,
  created_at AS "createdAt", resolved_at AS "resolvedAt"`;
const run = async (sql: string, values: unknown[] = []) => (await pool.query(sql, values)).rows;

export const repo: TicketRepo = {
  list: () => run(`SELECT ${cols} FROM tickets ORDER BY id`),
  get: async (id) => (await run(`SELECT ${cols} FROM tickets WHERE id = $1`, [id]))[0] ?? null,
  create: async (t) => (await run(
    `INSERT INTO tickets (customer_id, category_id, title, priority) VALUES ($1,$2,$3,$4) RETURNING ${cols}`,
    [t.customerId, t.categoryId, t.title, t.priority]))[0],
  update: async (id, p) => (await run(
    `UPDATE tickets SET title = COALESCE($2, title), priority = COALESCE($3, priority),
       status = COALESCE($4, status),
       resolved_at = CASE WHEN COALESCE($4, status) IN ('resolved','closed')
                     THEN COALESCE(resolved_at, now()) END
     WHERE id = $1 RETURNING ${cols}`,
    [id, p.title, p.priority, p.status]))[0] ?? null,
  remove: async (id) => (await run('DELETE FROM tickets WHERE id = $1 RETURNING id', [id])).length > 0,
  ping: () => run('SELECT 1'),
};
