# `src/app/api/admin/get-orders`

This folder contains the endpoint for fetching all orders for admin review.

## File

- `route.ts`

## Method

- `GET`

## Responsibilities

- fetch all orders
- populate user and assigned delivery-boy references
- sort by latest creation time first

## Consumed By

- `src/app/admin/manage-orders/page.tsx`

