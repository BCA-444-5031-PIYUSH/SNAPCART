# `src/redux`

This folder contains Snapcart's client-side state management.

## Files

- `store.ts`: creates the Redux store
- `StoreProvider.tsx`: Redux provider wrapper
- `userSlice.ts`: current user profile state
- `cartSlice.ts`: cart items and price totals

## State Philosophy

Redux is used for browser-centric state only. Durable business records still live in MongoDB and are fetched through API routes.

