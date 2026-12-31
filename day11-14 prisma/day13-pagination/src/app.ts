import { listQuery } from './query';
import express, { ErrorRequestHandler } from 'express';
import { z, ZodError } from 'zod';
import { NotFound, Service } from './service';

const id = z.coerce.number().int().positive();
const priority = z.enum(['low', 'medium', 'high']);
const create = z.object({ customerId: id, categoryId: id, title: z.string().trim().min(1), priority });
const patch = z.object({
  title: z.string().trim().min(1), priority,
  status: z.enum(['open', 'in_progress', 'resolved', 'closed']),
}).partial();

export function createApp(service: Service) {
  const app = express();
  app.use(express.json());
  app.get('/health', async (_req, res) => {
    try { await service.health(); res.json({ status: 'ok' }); }
    catch { res.status(503).json({ status: 'database unavailable' }); }
  });
  app.get('/tickets', async (req, res) => { res.json(await service.list(listQuery.parse(req.query))); });
  app.get('/tickets/:id', async (req, res) => { res.json(await service.get(id.parse(req.params.id))); });
  app.post('/tickets', async (req, res) => { res.status(201).json(await service.create(create.parse(req.body))); });
  app.patch('/tickets/:id', async (req, res) => {
    res.json(await service.update(id.parse(req.params.id), patch.parse(req.body)));
  });
  app.delete('/tickets/:id', async (req, res) => {
    await service.remove(id.parse(req.params.id));
    res.status(204).end();
  });
  const onError: ErrorRequestHandler = (err, _req, res, _next) => {
    if (err instanceof ZodError) { res.status(400).json({ errors: err.issues }); return; }
    if (err instanceof NotFound) { res.status(404).json({ error: err.message }); return; }
    if (err.code === '23503' || err.code === 'P2003') { res.status(400).json({ error: 'Unknown customer or category' }); return; }
    if (err.type === 'entity.parse.failed') { res.status(400).json({ error: 'Invalid JSON' }); return; }
    console.error(err.message);
    res.status(500).json({ error: 'Server error' });
  };
  app.use(onError);
  return app;
}
