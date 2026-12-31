-- Every statement below should FAIL.
-- invalid priority
INSERT INTO tickets (customer_id, category_id, title, priority) VALUES (1,1,'x','urgent');
-- duplicate user
INSERT INTO users (full_name, email, role) VALUES ('Copy','ravi@example.com','agent');
-- orphan ticket
INSERT INTO tickets (customer_id, category_id, title, priority) VALUES (999,1,'x','low');
-- missing title
INSERT INTO tickets (customer_id, category_id, priority) VALUES (1,1,'low');
-- customer who still has tickets
DELETE FROM customers WHERE id = 1;
