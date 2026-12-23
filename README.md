# plotno-auth

Shared sign-in for the sites on `*.plotno.by`, available at <https://auth.plotno.by>.

## Services

| Service           | Folder | Purpose                                               | Knows only                      |
| ----------------- | ------ | ----------------------------------------------------- | ------------------------------- |
| `plotno-auth-web` | `web`  | Next.js pages. Forwards `/api/auth/*` to the API      | `AUTH_API_URL`                  |
| `plotno-auth-api` | `api`  | Elysia and Better Auth. Applies migrations on startup | `DATABASE_URL` and its settings |
| `plotno-auth-pg`  | none   | Postgres. Only the API connects to it                 | nothing                         |

Only `plotno-auth-web` has a public domain. The services share no files, so each of them can move to another server: run it there and change the address in the variable.

## Use from another service

1. Set `AUTH_API_URL` in the environment of the service.
2. Send visitors without a session to `https://auth.plotno.by/sign-in?redirect=<address of the page>`. The origin has to be listed in `TRUSTED_ORIGINS`.
3. On the server, request `GET {AUTH_API_URL}/api/auth/get-session?disableRefresh=true` with the `cookie` header of the visitor. The answer is the session with the user, or `null`.

## Run locally

1. Copy `.env.example` to `.env` and fill it in.
2. Start the services and open <http://localhost:3000>:

```bash
docker compose -f docker-compose.yml -f docker-compose.local.yml up --build
```

## Checks

Run in `api` and in `web`:

```bash
bun lint && bun fmt --check && bun check
```

## Change the database schema

Run in `api` with the variables from `.env.example` set:

```bash
bun --bun x auth@1.7.31 generate --config src/auth.ts --adapter drizzle --dialect postgresql --output src/db/schema/auth.ts -y
bun x drizzle-kit generate
```

## Deployment

Compose `plotno-auth` in Dokploy, project plotno.by, branch `main`. A push to `main` starts a deployment through the GitHub webhook. The variables are described in `.env.example`.
