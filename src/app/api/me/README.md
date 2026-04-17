# `src/app/api/me`

This folder contains the endpoint for loading the authenticated user's database profile.

## File

- `route.ts`

## Method

- `GET`

## Responsibilities

- read the current session
- load the corresponding MongoDB user record
- exclude the password field
- return the enriched user profile used by Redux

