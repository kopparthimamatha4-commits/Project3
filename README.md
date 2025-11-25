# D Drive

Monorepo for D Drive (web-first ride booking).

## Structure
- packages/frontend - React app
- packages/backend  - Node backend
- packages/shared   - shared types and utilities
- infra             - docker-compose for local dev

## Quickstart (requires Docker)
1. cp .env.example .env
2. docker-compose -f infra/docker-compose.dev.yml up --build
