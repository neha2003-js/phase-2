-- 1. Equipment not under maintenance
SELECT e.name FROM equipment e WHERE NOT EXISTS
 (SELECT 1 FROM maintenance m WHERE m.equipment_id = e.id AND m.finished_on IS NULL);
-- 2. Pending approvals
SELECT id, equipment_id, employee_id FROM bookings WHERE status = 'pending' ORDER BY starts_at;
-- 3. Biju's bookings
SELECT * FROM bookings WHERE employee_id = 2 ORDER BY starts_at DESC;
-- 4. Equipment count per category
SELECT c.name, count(e.id) FROM categories c LEFT JOIN equipment e ON e.category_id = c.id GROUP BY c.name;
-- 5. Bookings per item
SELECT e.name, count(b.id) FROM equipment e LEFT JOIN bookings b ON b.equipment_id = e.id GROUP BY e.id, e.name;
-- 6. Employees with more than one booking
SELECT em.name, count(*) FROM employees em JOIN bookings b ON b.employee_id = em.id
GROUP BY em.id, em.name HAVING count(*) > 1;
-- 7. Items under maintenance
SELECT e.name, m.description FROM maintenance m JOIN equipment e ON e.id = m.equipment_id WHERE m.finished_on IS NULL;
-- 8. Items never booked
SELECT e.name FROM equipment e LEFT JOIN bookings b ON b.equipment_id = e.id WHERE b.id IS NULL;
-- 9. Upcoming approved bookings
SELECT e.name, em.name AS employee, b.starts_at FROM bookings b
JOIN equipment e ON e.id = b.equipment_id JOIN employees em ON em.id = b.employee_id
WHERE b.status = 'approved' AND b.starts_at > now() ORDER BY b.starts_at;
-- 10. Approval decisions per manager
SELECT em.name, a.decision, count(*) FROM approvals a JOIN employees em ON em.id = a.approver_id
GROUP BY em.name, a.decision;

-- Transaction: approve booking 3 and record who approved it
BEGIN;
UPDATE bookings SET status = 'approved' WHERE id = 3 AND status = 'pending';
INSERT INTO approvals (booking_id, approver_id, decision) VALUES (3, 1, 'approved');
COMMIT;
