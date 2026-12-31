# Day 13: Validation, pagination and filtering
Same setup and database as Day 12 (copy its prisma/migrations folder here first).
Example: GET /tickets?page=1&pageSize=5&status=open,in_progress&priority=high&assignee=1&search=login&sortField=createdAt&sortDirection=desc
Edge cases to try (expect 400): page=0, pageSize=101, sortField=password, status=done.
A page past the end returns an empty list.
