-- 1. Open tickets, oldest first (expect ids 1-6)
SELECT id, title, priority FROM tickets WHERE status = 'open' ORDER BY created_at LIMIT 20;
-- 2. Unresolved high-priority tickets (expect 1, 2, 7)
SELECT id, title, status FROM tickets
WHERE priority = 'high' AND status IN ('open','in_progress') ORDER BY id;
-- 3. Status update with history (expect 1 history row)
WITH changed AS (
  UPDATE tickets SET status = 'in_progress' WHERE id = 1 AND status = 'open' RETURNING id
)
INSERT INTO status_history (ticket_id, old_status, new_status, changed_by)
SELECT id, 'open', 'in_progress', 2 FROM changed RETURNING *;
-- 4. Safe delete: only finished tickets (expect id 8)
DELETE FROM tickets WHERE id = 8 AND status IN ('resolved','closed') RETURNING id;
-- 5. Safe delete refuses an open ticket (expect 0 rows)
DELETE FROM tickets WHERE id = 2 AND status IN ('resolved','closed') RETURNING id;
