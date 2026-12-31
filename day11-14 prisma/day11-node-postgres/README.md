# Day 11: Node.js with PostgreSQL
Uses the support_ticket database from Day 7.
1. npm install
2. Copy .env.example to .env and set your password
3. npm run dev
4. Try requests.http (VS Code "REST Client" extension)
Failure test: stop PostgreSQL, then GET /health should return 503.
Stretch done: the pool closes on Ctrl+C.
