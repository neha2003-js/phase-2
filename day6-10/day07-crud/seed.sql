INSERT INTO users (full_name, email, role) VALUES
 ('Asha Nair','asha@example.com','admin'), ('Ravi Kumar','ravi@example.com','agent'),
 ('Meera Das','meera@example.com','agent'), ('John Paul','john@example.com','agent');
INSERT INTO customers (name, email) VALUES
 ('Acme','help@acme.example'), ('Globex','it@globex.example'), ('Initech','ops@initech.example');
INSERT INTO categories (name) VALUES ('Billing'), ('Technical'), ('Account');
INSERT INTO tickets (customer_id, category_id, title, priority, created_at)
 SELECT 1, 1 + g % 3, 'Acme issue ' || g,
        CASE WHEN g <= 2 THEN 'high' ELSE 'medium' END,
        TIMESTAMPTZ '2026-12-01' + g * INTERVAL '1 day'
 FROM generate_series(1,6) g;
INSERT INTO tickets (customer_id, category_id, title, priority, status, created_at, resolved_at) VALUES
 (2,2,'Login fails','high','in_progress','2026-12-10',NULL),
 (3,3,'Change email','low','resolved','2026-12-11','2026-12-12');
INSERT INTO assignments (ticket_id, user_id) VALUES (1,2), (2,2), (7,3), (8,3);
