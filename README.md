# plotno-auth

Shared sign-in for the sites on `*.plotno.by`, available at <https://account.plotno.by>.

## Services

| Service           | Folder | Purpose                                               | Knows only                      |
| ----------------- | ------ | ----------------------------------------------------- | ------------------------------- |
| `plotno-auth-web` | `web`  | Next.js pages. Forwards `/api/auth/*` to the API      | `AUTH_API_URL`                  |
| `plotno-auth-api` | `api`  | Elysia and Better Auth. Applies migrations on startup | `DATABASE_URL` and its settings |
| `plotno-auth-pg`  | none   | Postgres. Only the API connects to it                 | nothing                         |

Only `plotno-auth-web` has a public domain. The services share no files, so each of them can move to another server: run it there and change the address in the variable.

## Sign in to a site on `*.plotno.by`

1. Set `AUTH_API_URL` in the environment of the service.
2. Send visitors without a session to `https://account.plotno.by/sign-in?redirect=<address of the page>`. The origin has to be listed in `TRUSTED_ORIGINS`.
3. On the server, request `GET {AUTH_API_URL}/api/auth/get-session?disableRefresh=true` with the `cookie` header of the visitor. The answer is the session with the user, or `null`.

## Languages

The pages exist in three languages. The language is the first part of the address:

- English: no prefix, for example `/sign-in`
- Belarusian: `/be`, for example `/be/sign-in`
- Russian: `/ru`, for example `/ru/sign-in`

Send visitors to the page in the language of your site. A page without a language in the address, such as the pages that an application opens, is shown in the first known language of this list:

1. the language that the visitor chose on any site of Plotno, from the `language` cookie
2. the first supported language of the browser
3. English

The account pages always open in the language of the account. An account without a language uses the language of the address, then the list above. Sign-up saves the language of the form in the account. Emails are sent in the language of the page. The texts are in `web/lib/messages.ts` and `api/src/email-texts.ts`.

## Language of the account

The user in the session has `language`: `en`, `be`, `ru` or `null` when nothing is chosen. To change it, send `POST {AUTH_API_URL}/api/auth/update-user` with `{"language":"be"}`, the `cookie` header of the visitor and the `origin` header of your site.

A native application uses its access token in the `authorization: Bearer` header. The token needs the `openid` and `profile` scopes:

- read: `GET https://account.plotno.by/api/auth/oauth2/userinfo`, the answer has `language`: `en`, `be`, `ru` or `null`
- change: `POST https://account.plotno.by/api/auth/oauth2/language` with the JSON body `{"language":"be"}`, the answer is the same object

The second address accepts only `en`, `be` and `ru` and changes no other field of the account.

## Avatar

The user sets the avatar only on the account page. The products read its address:

- session: `image` of the user, or `null` if there is no avatar
- userinfo of a native application: `picture`, no such field if there is no avatar. The token needs the `profile` scope

The address opens without a session and a token. The answer is a square WebP picture. Do not build or parse the address: a new avatar always gets a new address, and the previous one answers 404. Show the initials when there is no avatar or it does not load.

`POST {AUTH_API_URL}/api/auth/avatar` and `DELETE` at the same address change the avatar. They accept requests only from the account page. `update-user` and `sign-up/email` reject the `image` field.

## Name and password

- `update-user` and `sign-up/email` remove the spaces around the name and reject an empty or a too long one.
- `change-password` always ends the other sessions and the refresh tokens of the native applications.

## Sign-out on all devices

`POST {AUTH_API_URL}/api/auth/sign-out-everywhere` ends all sessions of the user and deletes the tokens of the native applications. The request needs the `cookie` header of the user and the `origin` header of your site. The built-in `revoke-sessions` ends only the sessions.

## Sign in to a native application

The application uses OAuth 2.1 with PKCE through the system browser. The addresses are listed at <https://account.plotno.by/api/auth/.well-known/openid-configuration>.

1. Add the application to `api/src/oauth/apps.ts`. It is written to the database when the API starts.
2. In the application, listen on any free port of `127.0.0.1` and open the authorization address in the browser with these parameters:
   - `response_type=code`
   - `client_id` from `apps.ts`
   - `redirect_uri=http://127.0.0.1:<port>/callback`
   - `scope=openid profile email offline_access`
   - `resource` from `apps.ts`
   - a random `state`
   - `code_challenge` with `code_challenge_method=S256`
3. Check `state`, then exchange the code at the token address. The application has no secret. Send `client_id`, `code`, `redirect_uri`, `code_verifier` and `resource` as a form.
4. Refresh the access token with `grant_type=refresh_token` and the same `resource`. Every refresh returns a new refresh token and the previous one stops working.
5. On sign-out, revoke the refresh token.
6. When the token address answers `invalid_grant`, ask the user to sign in again. A password reset, a password change and the sign-out on all devices end all refresh tokens of the account. An access token that was issued before it works until it expires.

The service of the application checks the access token as a JWT:

- keys: `{AUTH_API_URL}/api/auth/jwks`
- issuer: `https://account.plotno.by/api/auth`
- audience: `resource` from `apps.ts`
- type: `at+jwt`
- user: `sub`

## Run locally

1. Copy `.env.example` to `.env` and fill it in.
2. Start the services and open <http://localhost:3000>:

```bash
docker compose -f docker-compose.yml -f docker-compose.local.yml up --build
```

## Checks

The linter, the formatter, the type checker and the test runner are built into Bun. Run all of them for both applications in the root folder:

```bash
bun run check
```

Husky runs the same command before every commit. To turn the hook on after cloning, run `bun install` in the root folder, in `api` and in `web`.

## Change the database schema

Run in `api` with the variables from `.env.example` set:

```bash
bun --bun x auth@1.7.31 generate --config src/auth.ts --adapter drizzle --dialect postgresql --output src/db/schema/auth.ts -y
bun x drizzle-kit generate
```

## Deployment

Compose `plotno-auth` in Dokploy, project plotno.by, branch `main`. A push to `main` starts a deployment through the GitHub webhook. The variables are described in `.env.example`.

## Change the public address

The service works at two addresses at the same time, so that sites and applications can move one by one:

1. Set `PUBLIC_URL` to the new address, `PREVIOUS_URL` to the old one and `TOKEN_ISSUER` to the old issuer.
2. Let every service accept both issuers and use the new address. Release the applications with the new address.
3. When every service accepts both issuers, clear `TOKEN_ISSUER`. New tokens get the new issuer. Until the tokens issued before expire, `userinfo` and `language` answer 401 to them, and the applications have to refresh them.
4. When the old address is not used any more, clear `PREVIOUS_URL` and turn the address off.

To go back, swap `PUBLIC_URL` and `PREVIOUS_URL` and clear `TOKEN_ISSUER`. The service writes the current address to the avatars when it starts.

## License

[PolyForm Strict License 1.0.0](LICENSE) with [additional permissions](ADDITIONAL-PERMISSIONS.md).
