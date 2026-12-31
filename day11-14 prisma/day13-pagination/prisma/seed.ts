import { PrismaClient } from '@prisma/client';
const prisma = new PrismaClient();
async function main() {
  if (await prisma.customer.count()) return console.log('Already seeded');
  await prisma.customer.create({ data: { name: 'Acme', email: 'help@acme.example' } });
  await prisma.category.create({ data: { name: 'Technical' } });
  await prisma.user.create({ data: { fullName: 'Ravi Kumar', email: 'ravi@example.com', role: 'agent' } });
  await prisma.ticket.create({ data: { customerId: 1, categoryId: 1, title: 'Login fails', priority: 'high' } });
}
main().finally(() => prisma.$disconnect());
