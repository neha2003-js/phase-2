CREATE TABLE users (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  full_name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE CHECK (email = lower(email)),
  role TEXT NOT NULL CHECK (role IN ('admin','agent'))
);
CREATE TABLE customers (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL UNIQUE CHECK (email = lower(email))
);
CREATE TABLE categories (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);
CREATE TABLE tickets (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id INT NOT NULL REFERENCES customers,
  category_id INT NOT NULL REFERENCES categories,
  title TEXT NOT NULL CHECK (title <> ''),
  priority TEXT NOT NULL CHECK (priority IN ('low','medium','high')),
  status TEXT NOT NULL DEFAULT 'open'
    CHECK (status IN ('open','in_progress','resolved','closed')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  resolved_at TIMESTAMPTZ,
  CHECK ((status IN ('resolved','closed')) = (resolved_at IS NOT NULL))
);
CREATE TABLE assignments (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  ticket_id INT NOT NULL REFERENCES tickets ON DELETE CASCADE,
  user_id INT NOT NULL REFERENCES users,
  assigned_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  unassigned_at TIMESTAMPTZ
);
-- business rule: one active assignee per ticket
CREATE UNIQUE INDEX one_active_assignment ON assignments (ticket_id) WHERE unassigned_at IS NULL;
CREATE TABLE comments (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  ticket_id INT NOT NULL REFERENCES tickets ON DELETE CASCADE,
  user_id INT REFERENCES users,
  body TEXT NOT NULL CHECK (body <> ''),
  is_system BOOLEAN NOT NULL DEFAULT false,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE status_history (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  ticket_id INT NOT NULL REFERENCES tickets ON DELETE CASCADE,
  old_status TEXT NOT NULL,
  new_status TEXT NOT NULL,
  changed_by INT NOT NULL REFERENCES users,
  changed_at TIMESTAMPTZ NOT NULL DEFAULT now()
);
CREATE TABLE labels (
  id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);
CREATE TABLE ticket_labels (
  ticket_id INT REFERENCES tickets ON DELETE CASCADE,
  label_id INT REFERENCES labels ON DELETE CASCADE,
  PRIMARY KEY (ticket_id, label_id)
);
