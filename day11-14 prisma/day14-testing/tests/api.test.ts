import request from 'supertest';
import { createApp } from '../src/app';
import { prisma } from '../src/db';
import { repo } from '../src/repository';
import { createService } from '../src/service';

const app = createApp(createService(repo));
const ticket = (over = {}) => ({ customerId: 1, categoryId: 1, title: 'Login fails', priority: 'high', ...over });

beforeEach(async () => {
  if (!process.env.DATABASE_URL?.endsWith('_test')) throw new Error('Not a test database');
  await prisma.$executeRawUnsafe('TRUNCATE "Ticket", "Customer", "Category" RESTART IDENTITY CASCADE');
  await prisma.customer.create({ data: { name: 'Acme', email: 'a@acme.example' } });
  await prisma.category.create({ data: { name: 'Technical' } });
  await prisma.ticket.create({ data: ticket() });
});
afterAll(() => prisma.$disconnect());

test.each([
  ['/health', 200], ['/tickets/1', 200], ['/tickets/99', 404], ['/tickets/abc', 400],
  ['/tickets?page=0', 400], ['/tickets?pageSize=101', 400], ['/tickets?sortField=secret', 400],
])('GET %s returns %i', async (url, code) => {
  await request(app).get(url).expect(code);
});
test('creates a ticket', async () => {
  const res = await request(app).post('/tickets').send(ticket({ title: 'New' })).expect(201);
  expect(res.body.status).toBe('open');
});
test('rejects an empty title', async () => {
  await request(app).post('/tickets').send(ticket({ title: '' })).expect(400);
});
test('rejects an unknown customer', async () => {
  await request(app).post('/tickets').send(ticket({ customerId: 99 })).expect(400);
});
test('paginates', async () => {
  await prisma.ticket.create({ data: ticket() });
  const res = await request(app).get('/tickets?pageSize=1').expect(200);
  expect(res.body).toMatchObject({ total: 2, totalPages: 2 });
  expect(res.body.data).toHaveLength(1);
});
test('filters by priority', async () => {
  const res = await request(app).get('/tickets?priority=low').expect(200);
  expect(res.body.total).toBe(0);
});
test('resolving sets resolvedAt', async () => {
  const res = await request(app).patch('/tickets/1').send({ status: 'resolved' }).expect(200);
  expect(res.body.resolvedAt).not.toBeNull();
});
test('deletes a ticket', async () => {
  await request(app).delete('/tickets/1').expect(204);
  await request(app).get('/tickets/1').expect(404);
});
test('returns 500 on a database error', async () => {
  const broken = { ...repo, get: async () => { throw new Error('db down'); } };
  await request(createApp(createService(broken))).get('/tickets/1').expect(500);
});
