DROP INDEX IF EXISTS tickets_status_created, assignments_active_user;
-- bulk data so the planner has a reason to use an index
INSERT INTO tickets (customer_id, category_id, title, priority, status, created_at, resolved_at)
SELECT 2, 1, 'Old ' || g, 'low', 'closed',
       now() - g * INTERVAL '1 minute', now()
FROM generate_series(1,50000) g;
ANALYZE tickets;

\echo 'BEFORE'
EXPLAIN ANALYZE SELECT id, title FROM tickets WHERE status = 'open' ORDER BY created_at LIMIT 20;
-- reason: the query filters on status and sorts on created_at
CREATE INDEX tickets_status_created ON tickets (status, created_at);
ANALYZE tickets;
\echo 'AFTER'
EXPLAIN ANALYZE SELECT id, title FROM tickets WHERE status = 'open' ORDER BY created_at LIMIT 20;

-- Stretch: status is in tickets and assignee is in assignments, so one composite
-- index cannot cover both. Index each side of the join instead.
CREATE INDEX assignments_active_user ON assignments (user_id, ticket_id) WHERE unassigned_at IS NULL;
