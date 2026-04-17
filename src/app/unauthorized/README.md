# `src/app/unauthorized`

This folder contains the access-denied page.

## File

- `page.tsx`: renders the fallback screen when a logged-in user reaches a route outside their role

## How It Is Reached

`src/proxy.ts` redirects a user here when the URL prefix and the user role do not match.

