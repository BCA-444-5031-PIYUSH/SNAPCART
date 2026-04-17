# `src/hooks`

This folder contains custom React hooks.

## Current Hook

- `useGetMe.tsx`: fetches the authenticated user profile from `/api/me` and stores it in Redux

## Why It Exists

The app uses both:

- NextAuth session data
- richer MongoDB user profile data

This hook bridges those two layers after login.

