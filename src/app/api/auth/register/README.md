# `src/app/api/auth/register`

This folder contains the credential-based registration endpoint.

## File

- `route.ts`

## Method

- `POST`

## Responsibilities

- connect to MongoDB
- validate name, email, and password length
- reject duplicate emails
- hash the password with `bcryptjs`
- create the user document

