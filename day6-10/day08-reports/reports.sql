-- Q: How many tickets does each assignee have in each status?
SELECT coalesce(u.full_name, 'Unassigned') AS assignee, t.status, count(*) AS total
FROM tickets t
LEFT JOIN assignments a ON a.ticket_id = t.id AND a.unassigned_at IS NULL
LEFT JOIN users u ON u.id = a.user_id
GROUP BY u.id, u.full_name, t.status
ORDER BY assignee, t.status;

-- Q: Which customers have more than five open tickets? (seed: Acme, 6)
SELECT c.name, count(*) AS open_tickets
FROM customers c JOIN tickets t ON t.customer_id = c.id
WHERE t.status = 'open'
GROUP BY c.id, c.name
HAVING count(*) > 5;

-- Q: Which users have no active assigned tickets? (seed: Asha, John)
SELECT u.full_name
FROM users u
LEFT JOIN assignments a ON a.user_id = u.id AND a.unassigned_at IS NULL
WHERE a.id IS NULL
ORDER BY u.full_name;

-- Q: What is the oldest unresolved ticket? (seed: id 1)
SELECT id, title, created_at FROM tickets
WHERE status IN ('open','in_progress') ORDER BY created_at LIMIT 1;

-- Q: How many tickets per category and priority?
SELECT c.name, t.priority, count(*) AS total
FROM categories c JOIN tickets t ON t.category_id = c.id
GROUP BY c.name, t.priority ORDER BY c.name, t.priority;

-- Stretch Q: How many tickets were created per assignee each week?
WITH weekly AS (
  SELECT a.user_id, date_trunc('week', t.created_at) AS week, count(*) AS total
  FROM tickets t JOIN assignments a ON a.ticket_id = t.id AND a.unassigned_at IS NULL
  GROUP BY a.user_id, week
)
SELECT u.full_name, w.week::date, w.total
FROM weekly w JOIN users u ON u.id = w.user_id
ORDER BY w.week, u.full_name;
