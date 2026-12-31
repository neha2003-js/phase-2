\echo 'Success: reassign ticket 2 to Meera'
BEGIN;
UPDATE assignments SET unassigned_at = now() WHERE ticket_id = 2 AND unassigned_at IS NULL;
INSERT INTO assignments (ticket_id, user_id) VALUES (2, 3);
INSERT INTO comments (ticket_id, body, is_system) VALUES (2, 'Reassigned to Meera', true);
COMMIT;

\echo 'Deliberate failure: the empty comment must roll everything back'
BEGIN;
UPDATE assignments SET unassigned_at = now() WHERE ticket_id = 2 AND unassigned_at IS NULL;
INSERT INTO assignments (ticket_id, user_id) VALUES (2, 4);
INSERT INTO comments (ticket_id, body, is_system) VALUES (2, '', true);
COMMIT; -- PostgreSQL turns this into ROLLBACK after an error

\echo 'Assignee should still be user 3'
SELECT user_id FROM assignments WHERE ticket_id = 2 AND unassigned_at IS NULL;
