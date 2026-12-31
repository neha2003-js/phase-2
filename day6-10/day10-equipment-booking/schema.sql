CREATE EXTENSION IF NOT EXISTS btree_gist;
CREATE TABLE employees (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE,
  role TEXT NOT NULL CHECK (role IN ('staff','manager'))
);
CREATE TABLE categories (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);
CREATE TABLE equipment (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  category_id INT NOT NULL REFERENCES categories,
  name TEXT NOT NULL,
  serial TEXT NOT NULL UNIQUE
);
CREATE TABLE bookings (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  equipment_id INT NOT NULL REFERENCES equipment,
  employee_id INT NOT NULL REFERENCES employees,
  starts_at TIMESTAMPTZ NOT NULL,
  ends_at TIMESTAMPTZ NOT NULL,
  status TEXT NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending','approved','rejected','returned')),
  CHECK (ends_at > starts_at),
  EXCLUDE USING gist (equipment_id WITH =, tstzrange(starts_at, ends_at) WITH &&)
    WHERE (status IN ('pending','approved'))
);
CREATE TABLE approvals (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  booking_id INT NOT NULL UNIQUE REFERENCES bookings,
  approver_id INT NOT NULL REFERENCES employees,
  decision TEXT NOT NULL CHECK (decision IN ('approved','rejected')),
  decided_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE maintenance (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  equipment_id INT NOT NULL REFERENCES equipment,
  description TEXT NOT NULL,
  started_on DATE NOT NULL,
  finished_on DATE CHECK (finished_on >= started_on)
);
CREATE INDEX bookings_employee ON bookings (employee_id, starts_at);
CREATE INDEX maintenance_open ON maintenance (equipment_id) WHERE finished_on IS NULL;
