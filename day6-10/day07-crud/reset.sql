\set ON_ERROR_STOP on
DROP TABLE IF EXISTS ticket_labels, labels, status_history, comments, assignments,
  tickets, categories, customers, users CASCADE;
\ir ../day06-modelling/schema.sql
\ir seed.sql
