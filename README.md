# MongoDB + NestJS + Docker Learning Project (Starter)

This starter is the foundation for a **Multi-Tenant Subscription Billing API**.

## What you get right now
- NestJS app with:
  - `GET /health`
  - `POST /organizations` + `GET /organizations` (MongoDB/Mongoose)
- Docker Compose:
  - `api` (NestJS)
  - `mongo` (MongoDB 7)
  - `mongo-express` (optional UI)

---

## Quickstart (Docker)
1) Create your env file:
```bash
cp .env.example .env
```

2) Start everything:
```bash
docker compose up --build
```

3) Try it:
- Health: `GET http://localhost:3000/health`
- Create org:
```bash
curl -X POST http://localhost:3000/organizations \
  -H "Content-Type: application/json" \
  -d '{"name":"Acme Inc"}'
```
- List orgs:
```bash
curl http://localhost:3000/organizations
```

4) Mongo Express (optional): `http://localhost:8081`

---

## Local dev (without Docker)
Requires MongoDB running locally.
```bash
npm install
npm run start:dev
```

---

# Learning Roadmap (8 milestones)

> Target outcome: by the end, you’ll have a portfolio-ready API that demonstrates **MongoDB modeling, aggregations, indexes, and tenant isolation**.

## Milestone 0 — Setup & sanity (2026-02-18)
- Run with Docker Compose
- Verify `/health` and `/organizations`
- Open Mongo Express and confirm documents are created

✅ Done when: you can create an org and see it in Mongo.

---

## Milestone 1 — Data modeling fundamentals
Add collections (modules) and decide embed vs reference:
- `User` (belongs to Organization)
- `Plan`
- `Subscription`
- `Invoice`
- `UsageRecord`

Guidelines:
- Embed: invoice breakdown snapshot
- Reference: user ↔ org, subscription ↔ plan

✅ Done when: you can create org + user + plan via endpoints.

---

## Milestone 2 — Authentication (JWT) + roles
- Register/login
- Store password hash (bcrypt)
- Roles: `admin`, `member`
- Use guards + decorators

✅ Done when: protected routes require JWT and role checks work.

---

## Milestone 3 — Multi-tenancy enforcement (the key learning)
Implement org scoping:
- Extract org context from JWT (or header for service-to-service)
- Add a **tenant guard**
- Ensure every query is filtered by `organizationId`

✅ Done when: users cannot access another org’s data even by guessing IDs.

---

## Milestone 4 — Usage tracking + indexes
- `POST /usage` to record events (api_calls, seats, etc.)
- Add indexes:
  - `UsageRecord: { organizationId: 1, date: 1 }`
  - `Invoice: { organizationId: 1, periodStart: 1, periodEnd: 1 }`

✅ Done when: you can query usage by month fast and reliably.

---

## Milestone 5 — Aggregations (billing engine v1)
Build:
- `GET /billing/preview?month=YYYY-MM`
  - aggregation pipeline sums usage
  - computes totals by feature
- `POST /invoices/generate`
  - writes invoice snapshot

✅ Done when: invoices are derived from usage using `$match`, `$group`, `$project`, optional `$lookup`.

---

## Milestone 6 — Transactions + idempotency
For invoice generation:
- Use Mongo transactions to:
  - create invoice
  - mark period as closed
- Add idempotency key support (avoid double invoices)

✅ Done when: re-running generation does not create duplicates and stays consistent on failure.

---

## Milestone 7 — Dashboard metrics endpoint
- `GET /dashboard/metrics`
  - MRR-like metrics (simplified)
  - invoice totals per month
  - top orgs by usage

✅ Done when: you can produce meaningful aggregated analytics.

---

## Milestone 8 — Production hardening (Docker + CI-ready)
- Multi-stage Docker build for prod image
- Add config validation
- Add pagination + filtering
- Add rate limiting (optional Redis)
- Add OpenAPI/Swagger docs

✅ Done when: you can run `docker build` and the prod container boots and serves.

---

## Suggested order of implementation (files)
1. `src/modules/users/*`
2. `src/modules/auth/*`
3. `src/common/tenant/*`
4. `src/modules/usage/*`
5. `src/modules/billing/*`
6. `src/modules/invoices/*`
7. `src/modules/dashboard/*`

---

## Notes
- This repo intentionally starts small; you’ll expand it as you learn.
- If you want, I can generate the next milestone modules (Users/Auth) in the same style.
