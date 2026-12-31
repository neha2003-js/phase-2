# Day 12: Prisma, migrations and seed
1. npm install, then copy .env.example to .env
2. npx prisma migrate dev --name init   (creates the database and migration)
3. Read prisma/migrations/*/migration.sql
4. npm run seed
5. npm run dev
## Commands
- npx prisma generate: rebuild the client
- npx prisma migrate dev --name x: new migration
- npx prisma migrate status: check state
- npx prisma migrate reset: wipe and rebuild (development only)
## Stretch: fix a faulty migration
Add a wrong field, run migrate dev, then correct schema.prisma and run migrate dev --name fix_field.
Keep applied migrations unedited.
Note: SQL CHECK constraints from Day 6 are not in schema.prisma; the API validates these values.
