\set ON_ERROR_STOP on
DROP TABLE IF EXISTS maintenance, approvals, bookings, equipment, categories, employees CASCADE;
\ir schema.sql
\ir seed.sql
