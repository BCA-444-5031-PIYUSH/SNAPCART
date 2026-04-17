# `src/app/api/check-for-admin`

This folder contains the endpoint used during onboarding to decide whether the `admin` role should still be offered.

## File

- `route.ts`

## Method

- `GET`

## Responsibilities

- query whether any admin user already exists
- return a boolean used by the role-selection UI

