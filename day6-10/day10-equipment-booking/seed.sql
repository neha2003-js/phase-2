INSERT INTO employees (name, email, role) VALUES
 ('Anu','anu@example.com','manager'), ('Biju','biju@example.com','staff'), ('Cini','cini@example.com','staff');
INSERT INTO categories (name) VALUES ('Laptop'), ('Camera'), ('Projector');
INSERT INTO equipment (category_id, name, serial) VALUES
 (1,'ThinkPad','LP-1'), (1,'MacBook','LP-2'), (2,'Canon R50','CM-1'), (3,'Epson X','PJ-1');
INSERT INTO bookings (equipment_id, employee_id, starts_at, ends_at, status) VALUES
 (1,2,'2026-12-01','2026-12-03','returned'), (2,2,'2027-01-05','2027-01-07','approved'),
 (3,3,'2027-01-06','2027-01-08','pending'), (1,3,'2027-01-10','2027-01-12','pending');
INSERT INTO approvals (booking_id, approver_id, decision) VALUES (1,1,'approved'), (2,1,'approved');
INSERT INTO maintenance (equipment_id, description, started_on, finished_on) VALUES
 (4,'Lamp replacement','2026-12-20',NULL), (1,'Battery check','2026-11-01','2026-11-02');
